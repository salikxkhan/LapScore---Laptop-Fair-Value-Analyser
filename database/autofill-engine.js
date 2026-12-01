/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Model Number Based Autofill Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * This engine:
 *   1. Listens for Model Number selection/input
 *   2. Normalizes the input
 *   3. Queries the laptop database (model_lookup table)
 *   4. Retrieves the full configuration (joining CPU, GPU, Display, etc.)
 *   5. Maps database fields → existing LapScore form fields
 *   6. Populates all applicable form fields automatically
 *
 * IMPORTANT:
 *   • This engine does NOT contain any hard-coded laptop specifications.
 *   • All data comes from the database (LapScoreDatabase or API).
 *   • The engine works with an empty database and will do nothing until
 *     real laptop data is added.
 *
 * COMPATIBILITY:
 *   • Designed to work with the existing LapScore input form.
 *   • Does not modify form structure — only fills values.
 *   • Respects existing cascading dropdown logic (cpuData, gpuData, etc.)
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreAutofill = (function() {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // CONFIGURATION
    // ─────────────────────────────────────────────────────────────────────────
    const CONFIG = {
        // Data source mode: 'local' (JSON file), 'api' (REST endpoint), 'indexeddb'
        dataSourceMode: 'local',

        // API endpoint (used when dataSourceMode = 'api')
        apiBaseUrl: '/api/v1/laptops',

        // Local JSON data path (used when dataSourceMode = 'local')
        localDataPath: './database/laptop-data.json',

        // Search configuration
        searchDebounceMs: 300,
        maxSearchResults: 50,
        minSearchLength: 2,

        // Autofill behavior
        overwriteExistingValues: true,     // If false, only fills empty fields
        enableProFields: true,             // Also fill pro/advanced fields
        showAutofillNotification: true,    // Show visual feedback on autofill
        autofillAnimationMs: 150,          // Delay between field fills (visual cascade)

        // UI feedback
        autofillBadgeId: 'autofill-badge',
        autofillHighlightClass: 'autofill-highlight',
        autofillHighlightDuration: 2000,

        // Missing value handling
        skipNullFields: true,
        skipUnknownFields: true,
        treatZeroAsValue: true
    };

    // ─────────────────────────────────────────────────────────────────────────
    // STATE
    // ─────────────────────────────────────────────────────────────────────────
    let _database = null;           // Loaded database reference
    let _isInitialized = false;
    let _isAutofillActive = false;
    let _lastAutofillModelId = null;
    let _searchDebounceTimer = null;

    // Cache for fast lookup
    let _lookupIndex = new Map();   // normalizedValue → { configId, modelId, brandId, displayLabel }
    let _configCache = new Map();   // configId → full configuration object


    // ═══════════════════════════════════════════════════════════════════════════
    // 1. INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Initialize the autofill engine.
     * Call this after the page loads and the database module is available.
     */
    async function init(options = {}) {
        // Merge custom options
        Object.assign(CONFIG, options);

        try {
            // Load database
            await _loadDatabase();

            // Build lookup index
            _buildLookupIndex();

            // Attach event listeners
            _attachEventListeners();

            _isInitialized = true;
            console.log('[LapScore Autofill] ✅ Engine initialized. ' +
                        `Lookup entries: ${_lookupIndex.size}. ` +
                        `Mode: ${CONFIG.dataSourceMode}`);

            return true;

        } catch (error) {
            console.error('[LapScore Autofill] ❌ Initialization failed:', error);
            return false;
        }
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DATABASE LOADING
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Load the laptop database based on configured data source mode.
     */
    async function _loadDatabase() {
        switch (CONFIG.dataSourceMode) {
            case 'local':
                _database = await _loadLocalDatabase();
                break;
            case 'api':
                // API mode — database is queried on-demand, not pre-loaded
                _database = { metadata: { name: 'API-backed database' } };
                break;
            case 'indexeddb':
                _database = await _loadIndexedDB();
                break;
            default:
                throw new Error(`Unknown data source mode: ${CONFIG.dataSourceMode}`);
        }
    }

    /**
     * Load database from local JSON file or in-memory LapScoreDatabase object.
     */
    async function _loadLocalDatabase() {
        // Try the in-memory global first (from laptop-database-schema.js)
        if (typeof window !== 'undefined' && window.LapScoreDatabase) {
            return window.LapScoreDatabase;
        }

        // Try fetching from file
        try {
            const response = await fetch(CONFIG.localDataPath);
            if (!response.ok) {
                console.warn('[LapScore Autofill] Local data file not found. Database is empty.');
                return _createEmptyDatabase();
            }
            return await response.json();
        } catch (e) {
            console.warn('[LapScore Autofill] Could not load local data. Using empty database.');
            return _createEmptyDatabase();
        }
    }

    /**
     * Load database from IndexedDB.
     */
    async function _loadIndexedDB() {
        // Future implementation placeholder
        console.warn('[LapScore Autofill] IndexedDB mode not yet implemented. Using empty database.');
        return _createEmptyDatabase();
    }

    /**
     * Create an empty database structure.
     */
    function _createEmptyDatabase() {
        return {
            metadata: { name: 'Empty Database', totalRecords: 0 },
            brands: { data: [] },
            families: { data: [] },
            cpus: { data: [] },
            gpus: { data: [] },
            displays: { data: [] },
            models: { data: [] },
            configurations: { data: [] },
            modelLookup: { data: [] },
            fieldMapping: {},
            specialValues: {},
            normalizationRules: { normalize: (s) => s ? s.trim().toLowerCase().replace(/[\s\-\/\\().,'_]+/g, '') : '' }
        };
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 3. LOOKUP INDEX BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Build an in-memory Map from the modelLookup table for fast search.
     */
    function _buildLookupIndex() {
        _lookupIndex.clear();
        _configCache.clear();

        const lookupData = _database?.modelLookup?.data || [];
        const configData = _database?.configurations?.data || [];

        // Index all lookup entries
        for (const entry of lookupData) {
            const key = entry.normalizedValue;
            if (key) {
                // Allow multiple entries per normalized value (variants)
                if (!_lookupIndex.has(key)) {
                    _lookupIndex.set(key, []);
                }
                _lookupIndex.get(key).push({
                    configurationId: entry.configurationId,
                    modelId:         entry.modelId,
                    brandId:         entry.brandId,
                    lookupValue:     entry.lookupValue,
                    lookupType:      entry.lookupType,
                    displayLabel:    entry.displayLabel,
                    brandName:       entry.brandName,
                    familyName:      entry.familyName
                });
            }
        }

        // Cache all configurations for O(1) retrieval
        for (const config of configData) {
            if (config.id) {
                _configCache.set(config.id, config);
            }
        }
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 4. MODEL NUMBER NORMALIZATION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Normalize a model number for consistent database lookup.
     *
     * This handles:
     *   - Case insensitivity
     *   - Spaces, hyphens, slashes
     *   - Extra whitespace
     *   - Parentheses, dots, commas
     *
     * WITHOUT changing the original display value.
     *
     * @param {string} input - Raw model number input
     * @returns {string} Normalized model number
     */
    function normalizeModelNumber(input) {
        if (!input || typeof input !== 'string') return '';

        // Use database's normalization rules if available
        if (_database?.normalizationRules?.normalize) {
            return _database.normalizationRules.normalize(input);
        }

        // Fallback normalization
        let result = input.trim().toLowerCase();
        result = result.replace(/[\s\-\/\\().,'_]+/g, '');
        return result.trim();
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 5. MODEL NUMBER SEARCH
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Search for laptop models matching a query.
     *
     * @param {string} query - Search query (model number, SKU, etc.)
     * @param {Object} filters - Optional filters { brandId, region, lookupType }
     * @returns {Array} Array of matching lookup entries
     */
    function searchModels(query, filters = {}) {
        if (!query || query.length < CONFIG.minSearchLength) {
            return [];
        }

        const normalizedQuery = normalizeModelNumber(query);
        if (!normalizedQuery) return [];

        const results = [];

        // 1. Exact match
        if (_lookupIndex.has(normalizedQuery)) {
            const exact = _lookupIndex.get(normalizedQuery);
            results.push(...exact.map(e => ({ ...e, matchType: 'exact' })));
        }

        // 2. Prefix match (for autocomplete)
        for (const [key, entries] of _lookupIndex) {
            if (key !== normalizedQuery && key.startsWith(normalizedQuery)) {
                for (const entry of entries) {
                    results.push({ ...entry, matchType: 'prefix' });
                }
                if (results.length >= CONFIG.maxSearchResults) break;
            }
        }

        // 3. Contains match (broader search)
        if (results.length < 5) {
            for (const [key, entries] of _lookupIndex) {
                if (!key.startsWith(normalizedQuery) && key.includes(normalizedQuery)) {
                    for (const entry of entries) {
                        results.push({ ...entry, matchType: 'contains' });
                    }
                    if (results.length >= CONFIG.maxSearchResults) break;
                }
            }
        }

        // Apply filters
        let filtered = results;
        if (filters.brandId) {
            filtered = filtered.filter(r => r.brandId === filters.brandId);
        }
        if (filters.region) {
            // Check config for region match
            filtered = filtered.filter(r => {
                const config = _configCache.get(r.configurationId);
                return !config || !config.region || config.region === filters.region;
            });
        }
        if (filters.lookupType) {
            filtered = filtered.filter(r => r.lookupType === filters.lookupType);
        }

        // Sort: exact → prefix → contains
        const priority = { exact: 0, prefix: 1, contains: 2 };
        filtered.sort((a, b) => (priority[a.matchType] || 3) - (priority[b.matchType] || 3));

        return filtered.slice(0, CONFIG.maxSearchResults);
    }

    /**
     * Search via API (when dataSourceMode = 'api').
     */
    async function _searchModelsAPI(query, filters = {}) {
        try {
            const params = new URLSearchParams({
                q: query,
                limit: CONFIG.maxSearchResults
            });
            if (filters.brandId) params.append('brand_id', filters.brandId);
            if (filters.region)  params.append('region', filters.region);

            const response = await fetch(`${CONFIG.apiBaseUrl}/search?${params}`);
            if (!response.ok) return [];
            return await response.json();

        } catch (error) {
            console.error('[LapScore Autofill] API search failed:', error);
            return [];
        }
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 6. CONFIGURATION RETRIEVAL
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Get the full laptop configuration (all specs) for a given configuration ID.
     * Resolves all foreign key references (CPU, GPU, Display, Brand, Family, Model).
     *
     * @param {string} configurationId
     * @returns {Object|null} Full resolved configuration
     */
    function getFullConfiguration(configurationId) {
        const config = _configCache.get(configurationId);
        if (!config) return null;

        // Resolve references
        const model   = _findById(_database?.models?.data, config.modelId);
        const brand   = model ? _findById(_database?.brands?.data, model.brandId) : null;
        const family  = model ? _findById(_database?.families?.data, model.familyId) : null;
        const cpu     = config.cpuId   ? _findById(_database?.cpus?.data, config.cpuId) : null;
        const gpu     = config.gpuId   ? _findById(_database?.gpus?.data, config.gpuId) : null;
        const display = config.displayId ? _findById(_database?.displays?.data, config.displayId) : null;

        return {
            config,
            model,
            brand,
            family,
            cpu,
            gpu,
            display
        };
    }

    /**
     * Get full configuration via API.
     */
    async function _getConfigurationAPI(configurationId) {
        try {
            const response = await fetch(`${CONFIG.apiBaseUrl}/configurations/${configurationId}`);
            if (!response.ok) return null;
            return await response.json();
        } catch (error) {
            console.error('[LapScore Autofill] API config fetch failed:', error);
            return null;
        }
    }

    function _findById(collection, id) {
        if (!collection || !id) return null;
        return collection.find(item => item.id === id) || null;
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 7. FORM AUTOFILL ENGINE
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Autofill the LapScore form with data from a selected laptop configuration.
     *
     * This is the core function. It:
     *   1. Retrieves the full configuration
     *   2. Iterates through the field mapping
     *   3. Transforms values as needed
     *   4. Sets each form field
     *   5. Triggers cascading dropdowns
     *   6. Shows visual feedback
     *
     * @param {string} configurationId - The configuration to fill from
     * @returns {Object} Result with { success, fieldsPopulated, fieldsSkipped, errors }
     */
    async function autofillForm(configurationId) {
        if (!configurationId) {
            return { success: false, error: 'No configuration ID provided' };
        }

        _isAutofillActive = true;
        const result = {
            success: true,
            fieldsPopulated: [],
            fieldsSkipped: [],
            errors: []
        };

        try {
            // 1. Get full configuration
            let fullConfig;
            if (CONFIG.dataSourceMode === 'api') {
                fullConfig = await _getConfigurationAPI(configurationId);
            } else {
                fullConfig = getFullConfiguration(configurationId);
            }

            if (!fullConfig) {
                return { success: false, error: 'Configuration not found' };
            }

            // 2. Get field mapping
            const mapping = _database?.fieldMapping || {};

            // 3. Enable Pro Mode if we have pro field data
            const hasProData = _hasProFieldData(fullConfig);
            if (hasProData && CONFIG.enableProFields) {
                _enableProMode();
            }

            // 4. Iterate through field mappings and set values
            const mappingEntries = Object.entries(mapping).filter(
                ([key, m]) => typeof m === 'object' && m.formId
            );

            let delay = 0;
            for (const [key, mappingDef] of mappingEntries) {
                // Skip pro fields if not enabled
                if (mappingDef.proField && !CONFIG.enableProFields) {
                    result.fieldsSkipped.push(key);
                    continue;
                }

                try {
                    // Resolve the value from the database path
                    const rawValue = _resolveDbPath(mappingDef.dbPath, fullConfig);

                    // Check for special values (NULL, UNKNOWN, etc.)
                    if (_shouldSkipValue(rawValue)) {
                        result.fieldsSkipped.push(key);
                        continue;
                    }

                    // Transform the value according to mapping rules
                    const transformedValue = _transformValue(rawValue, mappingDef);

                    if (transformedValue === null || transformedValue === undefined) {
                        result.fieldsSkipped.push(key);
                        continue;
                    }

                    // Set the form field (with optional animation delay)
                    setTimeout(() => {
                        const success = _setFormField(mappingDef.formId, transformedValue, mappingDef.fieldType);
                        if (success) {
                            _highlightField(mappingDef.formId);
                        }
                    }, delay);

                    delay += CONFIG.autofillAnimationMs;
                    result.fieldsPopulated.push(key);

                } catch (fieldError) {
                    result.errors.push({ field: key, error: fieldError.message });
                }
            }

            // 5. Show autofill notification
            if (CONFIG.showAutofillNotification) {
                _showAutofillBadge(result.fieldsPopulated.length);
            }

            // 6. Update price sliders if price data exists
            setTimeout(() => {
                _updatePriceSliders(fullConfig);
            }, delay + 100);

            _lastAutofillModelId = configurationId;

        } catch (error) {
            result.success = false;
            result.errors.push({ field: 'general', error: error.message });
            console.error('[LapScore Autofill] Autofill failed:', error);
        }

        _isAutofillActive = false;
        return result;
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 8. VALUE RESOLUTION & TRANSFORMATION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Resolve a dotted database path to a value.
     * E.g., 'cpu.cpuBrand' → fullConfig.cpu.cpuBrand
     */
    function _resolveDbPath(dbPath, fullConfig) {
        if (!dbPath || !fullConfig) return null;

        const parts = dbPath.split('.');
        let current = fullConfig;

        for (const part of parts) {
            if (current === null || current === undefined) return null;
            current = current[part];
        }

        return current;
    }

    /**
     * Transform a raw database value to the form field value.
     * Supports: 'direct', 'map', 'range', 'format', 'closest', 'calculate'
     */
    function _transformValue(rawValue, mappingDef) {
        if (rawValue === null || rawValue === undefined) return null;

        switch (mappingDef.transform) {
            case 'direct':
                return String(rawValue);

            case 'map':
                // Use valueMap to convert database values to form option values
                if (mappingDef.valueMap && mappingDef.valueMap.hasOwnProperty(rawValue)) {
                    return mappingDef.valueMap[rawValue];
                }
                return String(rawValue);

            case 'range':
                // Find the closest range bracket in form options
                return _findClosestRange(rawValue, mappingDef.formId);

            case 'format':
                // Format using a template
                if (mappingDef.formatTemplate) {
                    return mappingDef.formatTemplate.replace('{value}', rawValue);
                }
                return String(rawValue);

            case 'closest':
                // Find the closest option value in the select element
                return _findClosestOption(rawValue, mappingDef.formId);

            case 'calculate':
                // Future: computed values
                return null;

            default:
                return String(rawValue);
        }
    }

    /**
     * Check if a value should be skipped during autofill.
     */
    function _shouldSkipValue(value) {
        if (value === null || value === undefined) return CONFIG.skipNullFields;
        if (value === 'UNKNOWN' || value === 'Unknown') return CONFIG.skipUnknownFields;
        if (value === 'NOT_AVAILABLE' || value === 'N/A') return true;
        if (value === 'NOT_APPLICABLE') return true;
        if (value === 0 && !CONFIG.treatZeroAsValue) return true;
        return false;
    }

    /**
     * Find the closest matching option value in a <select> element.
     * Used for battery capacity and similar approximate-match fields.
     */
    function _findClosestOption(targetValue, fieldId) {
        const select = document.getElementById(fieldId);
        if (!select) return String(targetValue);

        const numTarget = parseFloat(targetValue);
        if (isNaN(numTarget)) return String(targetValue);

        let closest = null;
        let closestDiff = Infinity;

        for (const option of select.options) {
            const numOption = parseFloat(option.value);
            if (isNaN(numOption)) continue;

            const diff = Math.abs(numOption - numTarget);
            if (diff < closestDiff) {
                closestDiff = diff;
                closest = option.value;
            }
        }

        return closest || String(targetValue);
    }

    /**
     * Find the closest TGP range bracket.
     */
    function _findClosestRange(targetValue, fieldId) {
        const select = document.getElementById(fieldId);
        if (!select) return '';

        const numTarget = parseFloat(targetValue);
        if (isNaN(numTarget)) return '';

        let closest = '';
        let closestDiff = Infinity;

        for (const option of select.options) {
            const numOption = parseFloat(option.value);
            if (isNaN(numOption)) continue;

            const diff = Math.abs(numOption - numTarget);
            if (diff < closestDiff) {
                closestDiff = diff;
                closest = option.value;
            }
        }

        return closest;
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 9. FORM FIELD MANIPULATION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Set a form field's value and trigger appropriate events.
     */
    function _setFormField(fieldId, value, fieldType) {
        const element = document.getElementById(fieldId);
        if (!element) {
            console.warn(`[LapScore Autofill] Form field not found: ${fieldId}`);
            return false;
        }

        // Check if field already has a value and overwrite is disabled
        if (!CONFIG.overwriteExistingValues && element.value && element.value !== '') {
            return false;
        }

        switch (fieldType) {
            case 'select':
                return _setSelectValue(element, value);

            case 'input':
                element.value = value;
                element.dispatchEvent(new Event('input', { bubbles: true }));
                element.dispatchEvent(new Event('change', { bubbles: true }));
                return true;

            case 'hidden':
                element.value = value;
                element.dispatchEvent(new Event('change', { bubbles: true }));
                return true;

            case 'slider':
                element.value = value;
                element.dispatchEvent(new Event('input', { bubbles: true }));
                element.dispatchEvent(new Event('change', { bubbles: true }));
                return true;

            default:
                element.value = value;
                element.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
        }
    }

    /**
     * Set a <select> element's value, ensuring the option exists.
     * If exact value doesn't exist, try case-insensitive match.
     */
    function _setSelectValue(selectElement, value) {
        // Try exact match first
        for (const option of selectElement.options) {
            if (option.value === value) {
                selectElement.value = value;
                selectElement.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        // Try case-insensitive match
        const lowerValue = value.toLowerCase();
        for (const option of selectElement.options) {
            if (option.value.toLowerCase() === lowerValue) {
                selectElement.value = option.value;
                selectElement.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        // Try text content match
        for (const option of selectElement.options) {
            if (option.textContent.toLowerCase().includes(lowerValue)) {
                selectElement.value = option.value;
                selectElement.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        console.warn(`[LapScore Autofill] Option "${value}" not found in #${selectElement.id}`);
        return false;
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 10. UI HELPERS
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Highlight a field that was autofilled.
     */
    function _highlightField(fieldId) {
        const element = document.getElementById(fieldId);
        if (!element) return;

        // Add visual highlight
        element.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
        element.style.boxShadow = '0 0 0 3px rgba(34, 197, 94, 0.3)';
        element.style.borderColor = '#22c55e';

        // Remove highlight after duration
        setTimeout(() => {
            element.style.boxShadow = '';
            element.style.borderColor = '';
        }, CONFIG.autofillHighlightDuration);
    }

    /**
     * Show the autofill badge notification.
     */
    function _showAutofillBadge(fieldsCount) {
        const badge = document.getElementById(CONFIG.autofillBadgeId);
        if (!badge) return;

        badge.textContent = `AI Auto-Fill Active — ${fieldsCount} fields populated`;
        badge.classList.remove('hidden');
        badge.style.display = 'inline-flex';

        // Auto-hide after 10 seconds
        setTimeout(() => {
            badge.classList.add('hidden');
        }, 10000);
    }

    /**
     * Enable Pro Mode toggle (for advanced fields like TDP, weight, cores).
     */
    function _enableProMode() {
        const proToggle = document.getElementById('proModeToggle');
        if (proToggle && !proToggle.checked) {
            proToggle.checked = true;
            proToggle.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    /**
     * Check if the configuration has any pro/advanced field data.
     */
    function _hasProFieldData(fullConfig) {
        const cpu = fullConfig?.cpu;
        const config = fullConfig?.config;
        return (
            (cpu?.totalCores && cpu.totalCores > 0) ||
            (cpu?.tdpWatts && cpu.tdpWatts > 0) ||
            (config?.weightKg && config.weightKg > 0)
        );
    }

    /**
     * Update the price slider and display to match autofilled price.
     */
    function _updatePriceSliders(fullConfig) {
        const price = fullConfig?.config?.currentPrice || fullConfig?.config?.launchPrice;
        if (!price || price <= 0) return;

        // Update price slider
        const priceSlider = document.getElementById('priceSlider');
        const priceHidden = document.getElementById('laptopPriceHidden');
        const priceDisplay = document.getElementById('priceDisplay');
        const priceNumInput = document.getElementById('priceNumInput');
        const priceFill = document.getElementById('priceFill');

        if (priceSlider) {
            const clampedPrice = Math.max(0, Math.min(300000, price));
            priceSlider.value = clampedPrice;
            priceSlider.dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (priceHidden) priceHidden.value = price;
        if (priceDisplay) priceDisplay.textContent = price.toLocaleString('en-IN');
        if (priceNumInput) priceNumInput.value = price;
        if (priceFill) {
            const pct = Math.min(100, (price / 300000) * 100);
            priceFill.style.width = pct + '%';
        }
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 11. EVENT LISTENERS
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Attach event listeners to the Model Number dropdown and related fields.
     */
    function _attachEventListeners() {
        // Listen for Model Number selection
        const modelNumberSelect = document.getElementById('modalNumber');
        if (modelNumberSelect) {
            modelNumberSelect.addEventListener('change', _onModelNumberSelected);
        }

        // Listen for Brand change (to filter search results)
        const brandSelect = document.getElementById('brand');
        if (brandSelect) {
            brandSelect.addEventListener('change', _onBrandChanged);
        }

        // Listen for Family change
        const familySelect = document.getElementById('laptopFamily');
        if (familySelect) {
            familySelect.addEventListener('change', _onFamilyChanged);
        }
    }

    /**
     * Handle Model Number selection from the dropdown.
     */
    async function _onModelNumberSelected(event) {
        const modelNumber = event.target.value;
        if (!modelNumber) return;

        // Get selected brand for filtering
        const brandSelect = document.getElementById('brand');
        const selectedBrand = brandSelect ? brandSelect.value : '';

        // Normalize and search
        const normalized = normalizeModelNumber(modelNumber);
        const results = searchModels(modelNumber, { brandId: selectedBrand });

        if (results.length === 1) {
            // Exact single match — autofill immediately
            const result = await autofillForm(results[0].configurationId);
            console.log('[LapScore Autofill] Autofill result:', result);

        } else if (results.length > 1) {
            // Multiple matches (variants) — use the first one
            // Future: show variant selection modal
            const result = await autofillForm(results[0].configurationId);
            console.log('[LapScore Autofill] Autofill result (first of', results.length, 'matches):', result);
        }
        // If 0 results: model number not in database. No action taken.
    }

    /**
     * Handle Brand change — could refresh available model numbers from DB.
     */
    function _onBrandChanged(event) {
        // Future: Dynamically populate families from database
        // For now, the existing laptopFamiliesData handles this
    }

    /**
     * Handle Family change — could refresh available model numbers from DB.
     */
    function _onFamilyChanged(event) {
        // Future: Dynamically populate model numbers from database
        // For now, the existing modalNumbersData handles this
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 12. UTILITY: POPULATE DROPDOWNS FROM DATABASE
    //     (For when the database has data — replaces hard-coded options)
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Populate Brand dropdown from database brands.
     * Only adds brands that have models in the database.
     */
    function populateBrandsFromDB(selectId = 'brand') {
        const brands = _database?.brands?.data || [];
        if (brands.length === 0) return false;

        const select = document.getElementById(selectId);
        if (!select) return false;

        // Keep existing options structure; only add new brands
        const existingValues = new Set();
        for (const opt of select.options) {
            existingValues.add(opt.value);
        }

        for (const brand of brands) {
            if (brand.isActive && !existingValues.has(brand.brandName)) {
                const option = document.createElement('option');
                option.value = brand.brandName;
                option.textContent = brand.brandName;
                // Insert before "Other" if it exists
                const otherOpt = Array.from(select.options).find(o => o.value === 'Other');
                if (otherOpt) {
                    select.insertBefore(option, otherOpt);
                } else {
                    select.add(option);
                }
            }
        }

        return true;
    }

    /**
     * Get all model numbers for a given brand + family from the database.
     */
    function getModelNumbers(brandName, familyName) {
        const results = [];
        const lookupData = _database?.modelLookup?.data || [];

        for (const entry of lookupData) {
            if (entry.lookupType === 'model_number') {
                if (brandName && entry.brandName !== brandName) continue;
                if (familyName && entry.familyName !== familyName) continue;
                results.push({
                    value: entry.lookupValue,
                    label: entry.displayLabel || entry.lookupValue,
                    configId: entry.configurationId
                });
            }
        }

        return results;
    }

    /**
     * Get all families for a given brand from the database.
     */
    function getFamilies(brandName) {
        const families = _database?.families?.data || [];
        const brands = _database?.brands?.data || [];

        const brand = brands.find(b => b.brandName === brandName);
        if (!brand) return [];

        return families
            .filter(f => f.brandId === brand.id && f.isActive)
            .map(f => ({ id: f.id, name: f.familyName, slug: f.familySlug, category: f.category }))
            .sort((a, b) => a.name.localeCompare(b.name));
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 13. RESET
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Clear all autofill state (used when user resets the form).
     */
    function reset() {
        _isAutofillActive = false;
        _lastAutofillModelId = null;

        // Hide autofill badge
        const badge = document.getElementById(CONFIG.autofillBadgeId);
        if (badge) badge.classList.add('hidden');
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // 14. PUBLIC API
    // ═══════════════════════════════════════════════════════════════════════════

    return {
        // Core
        init,
        reset,

        // Search
        searchModels,
        normalizeModelNumber,

        // Data
        getFullConfiguration,
        getModelNumbers,
        getFamilies,
        populateBrandsFromDB,

        // Autofill
        autofillForm,

        // State
        get isInitialized() { return _isInitialized; },
        get isAutofillActive() { return _isAutofillActive; },
        get lookupCount() { return _lookupIndex.size; },

        // Config
        get config() { return { ...CONFIG }; },
        updateConfig(options) { Object.assign(CONFIG, options); }
    };

})();


// ═══════════════════════════════════════════════════════════════════════════════
// AUTO-INITIALIZATION
// Wait for DOM and initialize the autofill engine
// ═══════════════════════════════════════════════════════════════════════════════
if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            LapScoreAutofill.init().then(success => {
                if (success) {
                    console.log('[LapScore Autofill] 🚀 Ready. Waiting for model number selection...');
                }
            });
        });
    } else {
        // DOM already loaded
        LapScoreAutofill.init().then(success => {
            if (success) {
                console.log('[LapScore Autofill] 🚀 Ready. Waiting for model number selection...');
            }
        });
    }
}

// Export for module environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LapScoreAutofill;
}
