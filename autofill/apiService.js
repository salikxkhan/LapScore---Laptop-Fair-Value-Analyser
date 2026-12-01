/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — API Service Layer
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Clean abstraction over the data source (local JSON, REST API, or IndexedDB).
 * All data retrieval flows through this service — the autofill engine never
 * touches raw data or network calls directly.
 *
 * ZERO laptop data. Schema + logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreAPI = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // CONFIGURATION
    // ─────────────────────────────────────────────────────────────────────────
    const _config = {
        mode: 'local',                           // 'local' | 'api' | 'indexeddb'
        apiBase: '/api/v1/laptops',
        localDataPath: './database/laptop-data.json',
        cacheEnabled: true,
        cacheTTL: 300000,                         // 5 min cache TTL
        rateLimitMs: 200,                         // Min ms between API calls
        maxRetries: 2,
        timeout: 8000
    };

    // ─────────────────────────────────────────────────────────────────────────
    // CACHE
    // ─────────────────────────────────────────────────────────────────────────
    const _cache = new Map();                     // key → { data, timestamp }
    let _lastRequestTime = 0;

    function _cacheGet(key) {
        if (!_config.cacheEnabled) return null;
        const entry = _cache.get(key);
        if (!entry) return null;
        if (Date.now() - entry.timestamp > _config.cacheTTL) {
            _cache.delete(key);
            return null;
        }
        return entry.data;
    }

    function _cacheSet(key, data) {
        if (!_config.cacheEnabled) return;
        _cache.set(key, { data, timestamp: Date.now() });
    }

    function clearCache() {
        _cache.clear();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // RATE LIMITING
    // ─────────────────────────────────────────────────────────────────────────
    async function _rateLimit() {
        const now = Date.now();
        const elapsed = now - _lastRequestTime;
        if (elapsed < _config.rateLimitMs) {
            await new Promise(r => setTimeout(r, _config.rateLimitMs - elapsed));
        }
        _lastRequestTime = Date.now();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // VALIDATION
    // ─────────────────────────────────────────────────────────────────────────
    function _sanitize(input) {
        if (typeof input !== 'string') return '';
        return input.replace(/[<>"'`;]/g, '').trim().substring(0, 300);
    }

    function _validateModelNumber(modelNumber) {
        if (!modelNumber || typeof modelNumber !== 'string') return false;
        if (modelNumber.length < 2 || modelNumber.length > 200) return false;
        return true;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // IN-MEMORY DATA STORE (for local mode)
    // ─────────────────────────────────────────────────────────────────────────
    let _store = null;

    async function _ensureStore() {
        if (_store) return _store;

        if (typeof window !== 'undefined' && window.LapScoreDatabase) {
            _store = window.LapScoreDatabase;
            return _store;
        }

        try {
            const resp = await fetch(_config.localDataPath);
            if (resp.ok) {
                _store = await resp.json();
                return _store;
            }
        } catch (e) { /* ignore */ }

        // Empty store fallback
        _store = {
            brands:          { data: [] },
            families:        { data: [] },
            cpus:            { data: [] },
            gpus:            { data: [] },
            displays:        { data: [] },
            models:          { data: [] },
            configurations:  { data: [] },
            modelLookup:     { data: [] }
        };
        return _store;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GENERIC FETCH (with retry + timeout + error handling)
    // ─────────────────────────────────────────────────────────────────────────
    async function _apiFetch(endpoint, params = {}) {
        await _rateLimit();

        const url = new URL(`${_config.apiBase}${endpoint}`, window.location.origin);
        Object.entries(params).forEach(([k, v]) => {
            if (v !== null && v !== undefined && v !== '') url.searchParams.set(k, v);
        });

        let lastError;
        for (let attempt = 0; attempt <= _config.maxRetries; attempt++) {
            try {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), _config.timeout);

                const resp = await fetch(url.toString(), {
                    method: 'GET',
                    headers: { 'Accept': 'application/json' },
                    signal: controller.signal
                });
                clearTimeout(timer);

                if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
                return await resp.json();

            } catch (err) {
                lastError = err;
                if (attempt < _config.maxRetries) {
                    await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
                }
            }
        }
        throw lastError;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PUBLIC API ENDPOINTS
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * GET /brands — Returns all active laptop brands
     * @returns {Array<{id, brandName, brandSlug}>}
     */
    async function getBrands() {
        const cacheKey = 'brands';
        const cached = _cacheGet(cacheKey);
        if (cached) return cached;

        let result;
        if (_config.mode === 'api') {
            result = await _apiFetch('/brands');
        } else {
            const store = await _ensureStore();
            result = (store.brands?.data || []).filter(b => b.isActive !== false);
        }

        _cacheSet(cacheKey, result);
        return result;
    }

    /**
     * GET /families?brand=HP — Returns families for a given brand
     * @param {string} brandName
     * @returns {Array<{id, familyName, familySlug, category}>}
     */
    async function getFamilies(brandName) {
        const safe = _sanitize(brandName);
        if (!safe) return [];

        const cacheKey = `families:${safe}`;
        const cached = _cacheGet(cacheKey);
        if (cached) return cached;

        let result;
        if (_config.mode === 'api') {
            result = await _apiFetch('/families', { brand: safe });
        } else {
            const store = await _ensureStore();
            const brand = (store.brands?.data || []).find(
                b => b.brandName === safe || b.brandSlug === safe.toLowerCase()
            );
            if (!brand) return [];

            result = (store.families?.data || [])
                .filter(f => f.brandId === brand.id && f.isActive !== false)
                .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0) || a.familyName.localeCompare(b.familyName));
        }

        _cacheSet(cacheKey, result);
        return result;
    }

    /**
     * GET /models?brand=HP&family=Pavilion — Returns model numbers
     * @param {string} brandName
     * @param {string} familyName
     * @returns {Array<{modelNumber, normalizedModel, modelName, displayLabel}>}
     */
    async function getModelNumbers(brandName, familyName) {
        const safeBrand  = _sanitize(brandName);
        const safeFamily = _sanitize(familyName);
        if (!safeBrand) return [];

        const cacheKey = `models:${safeBrand}:${safeFamily}`;
        const cached = _cacheGet(cacheKey);
        if (cached) return cached;

        let result;
        if (_config.mode === 'api') {
            result = await _apiFetch('/models', { brand: safeBrand, family: safeFamily });
        } else {
            const store = await _ensureStore();
            const lookups = store.modelLookup?.data || [];
            const idx = safeBrand === 'Apple' ? _buildIndex(store) : null;
            const rowByCfg = idx ? new Map(idx.searchRows.map(r => [r.configurationId, r])) : null;

            result = lookups
                .filter(l => {
                    if (l.lookupType !== 'model_number') return false;
                    if (safeBrand && l.brandName !== safeBrand) return false;
                    if (safeFamily && l.familyName !== safeFamily) return false;
                    return true;
                })
                .map(l => {
                    let displayLabel = l.displayLabel || l.lookupValue;
                    if (safeBrand === 'Apple' && rowByCfg) {
                        const row = rowByCfg.get(l.configurationId);
                        if (row?.summary) {
                            const rawParts = (row.summary.cpuSummary || '').split(' · ').filter(Boolean);
                            const chip = rawParts.length >= 2 && rawParts[0] === rawParts[1]
                                ? rawParts[0]
                                : rawParts.slice(0, 2).join(' ');
                            const yr = row.summary.modelYear ? ` (${row.summary.modelYear})` : '';
                            const ram = row.summary.ramStorageSummary ? ` · ${row.summary.ramStorageSummary}` : '';
                            const detail = `${chip}${yr}${ram}`.trim();
                            if (detail) displayLabel = `${l.lookupValue} — ${detail}`;
                        }
                    }
                    return {
                        modelNumber: l.lookupValue,
                        normalizedModel: l.normalizedValue,
                        configurationId: l.configurationId,
                        modelId: l.modelId,
                        displayLabel
                    };
                });
        }

        _cacheSet(cacheKey, result);
        return result;
    }

    /**
     * GET /by-model-number/:modelNumber — Searches with priority
     *
     * Search priority:
     *  1. Exact model_number
     *  2. Normalized model_number
     *  3. Exact SKU / part_number
     *  4. Variant code
     *  5. Approved alias (future)
     *
     * @param {string} modelNumber — raw model number input
     * @param {string} [brandFilter] — optional brand to narrow results
     * @returns {{ status, results: Array<LookupResult> }}
     *    status: 'exact' | 'normalized' | 'sku' | 'variant' | 'multiple' | 'none'
     */
    async function searchByModelNumber(modelNumber, brandFilter) {
        if (!_validateModelNumber(modelNumber)) {
            return { status: 'none', results: [] };
        }

        const safe = _sanitize(modelNumber);
        const normalized = _normalize(safe);

        const cacheKey = `search:${normalized}:${brandFilter || ''}`;
        const cached = _cacheGet(cacheKey);
        if (cached) return cached;

        let searchResult;
        if (_config.mode === 'api') {
            searchResult = await _apiFetch(`/by-model-number/${encodeURIComponent(safe)}`, {
                brand: brandFilter || ''
            });
        } else {
            await _ensureStore();
            searchResult = _localSearch(safe, normalized, brandFilter);
        }

        if (searchResult && (searchResult.status !== 'none' || (_store?.modelLookup?.data?.length || 0) > 0)) {
            _cacheSet(cacheKey, searchResult);
        }
        return searchResult;
    }

    function _dedupeByConfig(list) {
        const seen = new Set();
        const out = [];
        for (const item of list) {
            const key = item?.configurationId || `${item?.modelId || ''}:${item?.lookupValue || ''}`;
            if (!seen.has(key)) {
                seen.add(key);
                out.push(item);
            }
        }
        return out;
    }

    /**
     * Local search implementation with priority tiers.
     */
    function _localSearch(raw, normalized, brandFilter) {
        const store = _store;
        if (!store || !normalized) return { status: 'none', results: [] };

        const lookups = store.modelLookup?.data || [];
        const safeBrand = brandFilter ? _sanitize(brandFilter).toLowerCase() : null;

        // Filter by brand if provided (case-insensitive)
        const pool = safeBrand
            ? lookups.filter(l => (l.brandName || '').toLowerCase() === safeBrand)
            : lookups;

        // Priority 1: Exact model_number
        const exact = _dedupeByConfig(pool.filter(l => l.lookupType === 'model_number' && l.lookupValue === raw));
        if (exact.length === 1) return { status: 'exact', results: exact };
        if (exact.length > 1)  return { status: 'multiple', results: exact };

        // Priority 2: Normalized model_number
        const norm = _dedupeByConfig(pool.filter(l => l.lookupType === 'model_number' && l.normalizedValue === normalized));
        if (norm.length === 1)  return { status: 'normalized', results: norm };
        if (norm.length > 1)   return { status: 'multiple', results: norm };

        // Priority 3: Exact SKU
        const sku = _dedupeByConfig(pool.filter(l => l.lookupType === 'sku' && (l.lookupValue === raw || l.normalizedValue === normalized)));
        if (sku.length === 1) return { status: 'sku', results: sku };
        if (sku.length > 1)  return { status: 'multiple', results: sku };

        // Priority 4: Part number
        const part = _dedupeByConfig(pool.filter(l => l.lookupType === 'part_number' && (l.lookupValue === raw || l.normalizedValue === normalized)));
        if (part.length === 1) return { status: 'variant', results: part };
        if (part.length > 1)  return { status: 'multiple', results: part };

        // Priority 5: Variant code
        const variant = _dedupeByConfig(pool.filter(l => l.lookupType === 'variant_code' && l.normalizedValue === normalized));
        if (variant.length === 1) return { status: 'variant', results: variant };
        if (variant.length > 1)  return { status: 'multiple', results: variant };

        // Priority 6: Prefix search (autocomplete)
        const prefix = _dedupeByConfig(pool.filter(l => (l.normalizedValue || '').startsWith(normalized)));
        if (prefix.length === 1) return { status: 'variant', results: prefix };
        if (prefix.length > 1)  return { status: 'multiple', results: prefix.slice(0, 20) };

        return { status: 'none', results: [] };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // FAST INDEX & ENRICHMENT HELPERS
    // ─────────────────────────────────────────────────────────────────────────
    let _indexRef = null;
    let _indexCache = null;

    function _formatInr(amount) {
        const n = Number(amount);
        if (!n || isNaN(n) || n <= 0) return null;
        try {
            return '₹' + Math.round(n).toLocaleString('en-IN');
        } catch (e) {
            return '₹' + Math.round(n);
        }
    }

    function _buildIndex(store) {
        if (!store) return null;
        if (_indexCache && _indexRef === store && _indexCache.cfgCount === (store.configurations?.data?.length || 0)) {
            return _indexCache;
        }

        const brandMap = new Map();
        const familyMap = new Map();
        const modelMap = new Map();
        const cpuMap = new Map();
        const gpuMap = new Map();
        const displayMap = new Map();
        const configMap = new Map();

        (store.brands?.data || []).forEach(b => brandMap.set(b.id, b));
        (store.families?.data || []).forEach(f => familyMap.set(f.id, f));
        (store.models?.data || []).forEach(m => modelMap.set(m.id, m));
        (store.cpus?.data || []).forEach(c => cpuMap.set(c.id, c));
        (store.gpus?.data || []).forEach(g => gpuMap.set(g.id, g));
        (store.displays?.data || []).forEach(d => displayMap.set(d.id, d));

        const searchRows = [];
        const configs = store.configurations?.data || [];

        for (const cfg of configs) {
            configMap.set(cfg.id, cfg);
            const model = modelMap.get(cfg.modelId) || null;
            const brand = model ? brandMap.get(model.brandId) || null : null;
            const family = model ? familyMap.get(model.familyId) || null : null;
            const cpu = cfg.cpuId ? cpuMap.get(cfg.cpuId) || null : null;
            const gpu = cfg.gpuId ? gpuMap.get(cfg.gpuId) || null : null;
            const display = cfg.displayId ? displayMap.get(cfg.displayId) || null : null;

            const summary = _composeSummary({ config: cfg, model, brand, family, cpu, gpu, display });
            const rawMN = model?.modelNumber || '';
            const normMN = model?.normalizedModel || _normalize(rawMN);
            const haystack = [
                summary.brandName,
                summary.familyName,
                rawMN,
                normMN,
                summary.displayName,
                summary.cpuSummary,
                summary.gpuSummary,
                summary.ramStorageSummary,
                summary.displaySummary,
                summary.modelYear || ''
            ].join(' ').toLowerCase();

            searchRows.push({
                configurationId: cfg.id,
                modelId: model?.id || cfg.modelId,
                lookupValue: rawMN,
                displayLabel: rawMN,
                normalizedValue: normMN,
                brandName: summary.brandName,
                familyName: summary.familyName,
                lookupType: 'model_number',
                summary,
                haystack,
                tokens: haystack.split(/\s+/).filter(Boolean)
            });
        }

        _indexRef = store;
        _indexCache = {
            cfgCount: configs.length,
            brandMap, familyMap, modelMap, cpuMap, gpuMap, displayMap, configMap, searchRows
        };
        return _indexCache;
    }

    function _composeSummary(fullConfig) {
        const cfg = fullConfig?.config || {};
        const model = fullConfig?.model || {};
        const brand = fullConfig?.brand || {};
        const family = fullConfig?.family || {};
        const cpu = fullConfig?.cpu || {};
        const gpu = fullConfig?.gpu || {};
        const disp = fullConfig?.display || {};

        const cpuParts = [cpu.cpuFamily, cpu.cpuGeneration, cpu.totalCores ? `${cpu.totalCores}c` : null].filter(Boolean);
        let gpuParts = [];
        if (gpu.isDedicated && gpu.gpuModel) {
            gpuParts.push(gpu.gpuModel);
            if (gpu.vramGb > 0) gpuParts.push(`${gpu.vramGb}GB ${gpu.vramType || ''}`.trim());
        } else if (gpu.gpuBrand === 'Apple') {
            gpuParts.push(gpu.gpuModel || (gpu.appleGpuCores ? `${gpu.appleGpuCores}-core GPU` : 'Apple GPU'));
        } else if (gpu.gpuModel) {
            gpuParts.push(gpu.gpuModel);
        }

        const dispRes = disp.horizontalResolution && disp.verticalResolution
            ? `${disp.resolutionLabel || ''} ${disp.refreshRateHz ? disp.refreshRateHz + 'Hz' : ''}`.trim()
            : [disp.resolutionLabel, disp.refreshRateHz ? disp.refreshRateHz + 'Hz' : ''].filter(Boolean).join(' ');
        const dispParts = [
            disp.sizeInches ? `${disp.sizeInches}"` : null,
            disp.panelType || null,
            dispRes || null
        ].filter(Boolean);

        const price = cfg.currentPrice || cfg.launchPrice || null;
        return {
            configurationId: cfg.id || null,
            modelId: model.id || null,
            modelNumber: model.modelNumber || '',
            displayName: model.displayName || model.modelName || model.modelNumber || '',
            brandName: brand.brandName || '',
            familyName: family.familyName || '',
            modelYear: model.modelYear || null,
            cpuSummary: cpuParts.join(' · '),
            gpuSummary: gpuParts.join(' · '),
            ramStorageSummary: [
                cfg.ramCapacityGb ? `${cfg.ramCapacityGb}GB ${cfg.ramType || ''}`.trim() : null,
                cfg.storageCapacityGb ? `${cfg.storageCapacityGb >= 1000 ? (cfg.storageCapacityGb / 1000) + 'TB' : cfg.storageCapacityGb + 'GB'} ${cfg.storageType || ''}`.trim() : null
            ].filter(Boolean).join(' · '),
            displaySummary: dispParts.join(' · '),
            operatingSystem: cfg.operatingSystem || null,
            wifiStandard: cfg.wifiStandard || null,
            portsCount: Array.isArray(cfg.ports) ? cfg.ports.reduce((s, p) => s + (p.portCount || 1), 0) : 0,
            price,
            priceFormatted: _formatInr(price),
            verificationStatus: cfg.verificationStatus || 'unverified',
            confidenceLevel: cfg.confidenceLevel ?? null,
            dataSource: cfg.dataSource || null,
            sourceUrl: cfg.sourceUrl || null
        };
    }

    async function enrichCandidateSummaries(candidates) {
        if (!Array.isArray(candidates) || candidates.length === 0) return [];
        const store = await _ensureStore();
        const idx = _buildIndex(store);
        const rowByCfg = new Map((idx?.searchRows || []).map(r => [r.configurationId, r]));

        return candidates.map(c => {
            const matched = rowByCfg.get(c.configurationId);
            if (!matched) return c;
            return { ...c, summary: matched.summary };
        });
    }

    async function getConfigurationsByFamily(brandName, familyName) {
        const safeBrand = _sanitize(brandName || '').toLowerCase();
        const safeFam = _sanitize(familyName || '').toLowerCase();
        if (!safeBrand || !safeFam) return [];

        const store = await _ensureStore();
        const idx = _buildIndex(store);
        if (!idx) return [];

        const out = [];
        for (const row of idx.searchRows) {
            if (row.brandName.toLowerCase() !== safeBrand) continue;
            if (row.familyName.toLowerCase() !== safeFam) continue;
            out.push({
                configurationId: row.configurationId,
                modelId: row.modelId,
                lookupValue: row.lookupValue,
                displayLabel: row.displayLabel,
                normalizedValue: row.normalizedValue,
                brandName: row.brandName,
                familyName: row.familyName,
                lookupType: row.lookupType,
                summary: row.summary
            });
        }
        out.sort((a, b) => (b.summary?.modelYear || 0) - (a.summary?.modelYear || 0) || (b.summary?.price || 0) - (a.summary?.price || 0));
        return out;
    }

    function formatCandidateSummary(fullConfig) {
        return _composeSummary(fullConfig);
    }

    async function smartSearch(query, options = {}) {
        const safe = _sanitize(query || '');
        if (safe.length < 1) return [];

        const normalized = _normalize(safe);
        const store = await _ensureStore();
        const idx = _buildIndex(store);
        if (!idx) return [];

        const brandFilter = options.brand ? _sanitize(options.brand).toLowerCase() : '';
        const preferredBrand = options.preferredBrand ? _sanitize(options.preferredBrand).toLowerCase() : '';
        const limit = Math.min(Math.max(parseInt(options.limit, 10) || 15, 1), 40);
        const qTokens = safe.toLowerCase().split(/[\s,]+/).filter(Boolean);

        const scored = [];
        for (const row of idx.searchRows) {
            if (brandFilter && row.brandName.toLowerCase() !== brandFilter) continue;

            // Check token coverage across haystack
            let allMatch = qTokens.length > 0;
            for (const tok of qTokens) {
                if (!row.haystack.includes(tok)) { allMatch = false; break; }
            }
            const normMatch = normalized && row.normalizedValue === normalized;
            const normPrefix = normalized && row.normalizedValue.startsWith(normalized);
            if (!allMatch && !normMatch && !normPrefix) continue;

            let score = 30;
            if (row.lookupValue.toLowerCase() === safe.toLowerCase() || normMatch) score = 130;
            else if (normPrefix) score = 95;
            else if (row.normalizedValue.includes(normalized)) score = 70;
            else {
                // Boost word-start hits inside displayName
                for (const tok of qTokens) {
                    if (row.tokens.some(t => t.startsWith(tok))) score += 10;
                }
            }

            if (preferredBrand && row.brandName.toLowerCase() === preferredBrand) score += 3;
            if (row.summary.verificationStatus === 'verified') score += 6;
            score += ((row.summary.modelYear || 2020) - 2010) * 0.1;
            scored.push({ score, row });
        }

        scored.sort((a, b) => b.score - a.score || (a.row.summary.displayName || a.row.lookupValue || '').localeCompare(b.row.summary.displayName || b.row.lookupValue || ''));
        return scored.slice(0, limit).map(item => ({
            configurationId: item.row.configurationId,
            modelId: item.row.modelId,
            lookupValue: item.row.lookupValue,
            displayLabel: item.row.displayLabel,
            normalizedValue: item.row.normalizedValue,
            brandName: item.row.brandName,
            familyName: item.row.familyName,
            lookupType: item.row.lookupType,
            summary: item.row.summary,
            matchScore: Math.round(item.score)
        }));
    }

    /**
     * GET /configuration/:id — Full resolved configuration
     * @param {string} configId
     * @returns {Object|null} { config, model, brand, family, cpu, gpu, display, ports }
     */
    async function getConfiguration(configId) {
        if (!configId) return null;

        const cacheKey = `config:${configId}`;
        const cached = _cacheGet(cacheKey);
        if (cached) return cached;

        let result;
        if (_config.mode === 'api') {
            result = await _apiFetch(`/configurations/${encodeURIComponent(configId)}`);
        } else {
            await _ensureStore();
            result = _localGetConfiguration(configId);
        }

        if (result) _cacheSet(cacheKey, result);
        return result;
    }

    function _localGetConfiguration(configId) {
        const store = _store;
        if (!store) return null;
        const idx = _buildIndex(store);

        const config = idx ? idx.configMap.get(configId) : (store.configurations?.data || []).find(c => c.id === configId);
        if (!config) return null;

        const model   = idx ? (idx.modelMap.get(config.modelId) || null) : (store.models?.data || []).find(m => m.id === config.modelId) || null;
        const brand   = model ? (idx ? (idx.brandMap.get(model.brandId) || null) : (store.brands?.data || []).find(b => b.id === model.brandId) || null) : null;
        const family  = model ? (idx ? (idx.familyMap.get(model.familyId) || null) : (store.families?.data || []).find(f => f.id === model.familyId) || null) : null;
        const cpu     = config.cpuId ? (idx ? (idx.cpuMap.get(config.cpuId) || null) : (store.cpus?.data || []).find(c => c.id === config.cpuId) || null) : null;
        const gpu     = config.gpuId ? (idx ? (idx.gpuMap.get(config.gpuId) || null) : (store.gpus?.data || []).find(g => g.id === config.gpuId) || null) : null;
        const display = config.displayId ? (idx ? (idx.displayMap.get(config.displayId) || null) : (store.displays?.data || []).find(d => d.id === config.displayId) || null) : null;

        return { config, model, brand, family, cpu, gpu, display };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // NORMALIZATION (mirrors SQL normalize_model_number function)
    // ─────────────────────────────────────────────────────────────────────────
    function _normalize(input) {
        if (typeof LapScoreNormalize !== 'undefined' && typeof LapScoreNormalize.normalize === 'function') {
            return LapScoreNormalize.normalize(input);
        }
        if (!input || typeof input !== 'string') return '';
        return input.trim().toLowerCase().replace(/[\s\-\/\\().,'_:;!@#$%^&*=\[\]{}|~`]+/g, '');
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PUBLIC API
    // ─────────────────────────────────────────────────────────────────────────
    return {
        // Endpoints
        getBrands,
        getFamilies,
        getModelNumbers,
        getConfigurationsByFamily,
        searchByModelNumber,
        smartSearch,
        getConfiguration,
        enrichCandidateSummaries,
        formatCandidateSummary,

        // Status / Utilities
        getStatus() {
            const store = _store || (typeof window !== 'undefined' ? window.LapScoreDatabase : null);
            return {
                mode: _config.mode,
                loaded: !!(store?.configurations?.data?.length),
                totalConfigurations: store?.configurations?.data?.length || 0,
                totalModels: store?.models?.data?.length || 0,
                totalBrands: store?.brands?.data?.length || 0
            };
        },
        clearCache() {
            _indexRef = null;
            _indexCache = null;
            _cache.clear();
        },
        normalize: _normalize,
        sanitize: _sanitize,

        // Configuration
        configure(opts) { Object.assign(_config, opts); },
        get mode() { return _config.mode; }
    };

})();

// ─── Export ──────────────────────────────────────────────────────────────────
if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreAPI;
if (typeof window !== 'undefined') window.LapScoreAPI = LapScoreAPI;
