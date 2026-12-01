/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Master Autofill Controller
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * The top-level orchestrator that connects all autofill modules:
 *
 *   User selects Model Number
 *        ↓
 *   handleModelNumberChange()       — [this file]
 *        ↓
 *   normalizeModelNumber()          — normalization.js
 *        ↓
 *   fetchLaptopByModelNumber()      — apiService.js
 *        ↓
 *   retrieveLaptopConfiguration()   — apiService.js
 *        ↓
 *   populateLapScoreForm()          — formPopulation.js (via mappingEngine.js + dependencyEngine.js)
 *        ↓
 *   updateAutofillStatus()          — status.js
 *        ↓
 *   calculateDataCompleteness()     — status.js
 *        ↓
 *   User Reviews / Edits
 *        ↓
 *   Analyze & Generate Score        — existing scoring engine (untouched)
 *
 * ZERO laptop data. Architecture + logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreAutofillController = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // STATE
    // ─────────────────────────────────────────────────────────────────────────
    let _initialized = false;
    let _listenersAttached = false;
    let _lastConfigId = null;
    let _lastResult = null;
    let _debounceTimer = null;
    let _seriesTimer = null;
    let _badgeTimer = null;
    let _requestSeq = 0;

    const _config = {
        debounceMs:       300,
        enableDynamic:    true,      // Use DB for brand/family dropdowns when data exists
        preserveFallback: true       // Keep existing hard-coded data as fallback
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Initialize the complete autofill system.
     * Call after DOMContentLoaded and after all modules are loaded.
     */
    async function init(options = {}) {
        Object.assign(_config, options);

        try {
            // 1. Attach model number event listener (primary trigger)
            _attachModelNumberListener();

            // 2. Attach brand/family listeners for dynamic DB loading
            if (_config.enableDynamic) {
                _attachDynamicListeners();
            }

            // 3. Attach instant Smart Search input
            _attachSmartSearchListeners();

            // 4. Attach user modification tracking
            LapScoreFormPopulation.trackUserModifications();

            // 5. Try to populate brands from database (non-destructive)
            await _tryPopulateBrandsFromDB();

            // Update indexed model count pill if present
            _updateDbCountBadge();

            _initialized = true;
            console.log('[LapScore Controller] ✅ Autofill system initialized.');

        } catch (err) {
            console.error('[LapScore Controller] ❌ Init failed:', err);
        }

        return _initialized;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // EVENT LISTENERS
    // ═══════════════════════════════════════════════════════════════════════════

    function _hideAutofillBadge() {
        clearTimeout(_badgeTimer);
        const badge = document.getElementById('autofill-badge');
        if (badge) {
            badge.classList.add('hidden');
            badge.style.display = '';
        }
    }

    function _hideAppleSeriesPicker() {
        clearTimeout(_seriesTimer);
        const picker = document.getElementById('apple-series-picker');
        if (picker) {
            picker.classList.add('hidden');
            picker.innerHTML = '';
        }
    }

    function _renderAppleSeriesPicker(familyName, candidates, activeConfigId = null) {
        const picker = document.getElementById('apple-series-picker');
        if (!picker || !candidates || candidates.length === 0) {
            _hideAppleSeriesPicker();
            return;
        }

        const headerTitle = `Choose ${familyName} Edition (Model A-Number Optional)`;
        const cardsHtml = candidates.map((c) => {
            const s = c.summary || {};
            const isSelected = activeConfigId && c.configurationId === activeConfigId;
            const borderCls = isSelected
                ? 'border-red-500 bg-red-50/70 dark:bg-red-950/30 ring-1 ring-red-500'
                : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900/90 hover:border-blue-500';
            const cpuParts = (s.cpuSummary || '').split(' · ').filter(Boolean);
            const chipLabel = (cpuParts.length >= 2 && cpuParts[0] === cpuParts[1]
                ? cpuParts[0]
                : cpuParts.slice(0, 2).join(' ')) || c.lookupValue;
            return `
                <button type="button" data-apple-config-id="${_escapeHtml(c.configurationId || '')}" data-apple-model="${_escapeHtml(c.lookupValue || '')}"
                    class="apple-series-card text-left p-2.5 rounded-xl border ${borderCls} transition-all duration-150 focus:outline-none">
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-bold text-xs text-slate-900 dark:text-white">${_escapeHtml(chipLabel)}</span>
                        ${s.modelYear ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300 font-semibold">${_escapeHtml(String(s.modelYear))}</span>` : ''}
                    </div>
                    <div class="text-[11px] text-slate-600 dark:text-neutral-400 mt-1 truncate">
                        ${_escapeHtml([s.ramStorageSummary, s.gpuSummary].filter(Boolean).join(' · '))}
                    </div>
                    <div class="flex items-center justify-between gap-1.5 text-[10px] mt-1.5 pt-1 border-t border-slate-100 dark:border-neutral-800 text-slate-500 dark:text-neutral-400">
                        <span>ID: ${_escapeHtml(c.lookupValue)}</span>
                        ${s.priceFormatted ? `<span class="font-semibold text-slate-800 dark:text-neutral-200">${_escapeHtml(s.priceFormatted)}</span>` : ''}
                    </div>
                </button>`;
        }).join('');

        picker.innerHTML = `
            <div class="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                <div class="text-xs font-bold text-slate-800 dark:text-neutral-200">
                    ✨ ${_escapeHtml(headerTitle)}
                </div>
                <span class="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">${candidates.length} ${candidates.length === 1 ? 'edition' : 'editions'} · Click any to auto-fill</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                ${cardsHtml}
            </div>`;
        picker.classList.remove('hidden');

        picker.querySelectorAll('.apple-series-card').forEach(btn => {
            btn.addEventListener('click', () => {
                clearTimeout(_seriesTimer);
                const cfgId = btn.getAttribute('data-apple-config-id');
                const modNum = btn.getAttribute('data-apple-model');
                if (cfgId) {
                    handleModelNumberChange(modNum, cfgId);
                }
            });
        });
    }

    async function _handleAppleFamilySelected(familyName) {
        clearTimeout(_seriesTimer);
        if (!familyName || familyName === 'Other' || familyName === 'Unknown / Not Sure') {
            _hideAppleSeriesPicker();
            return;
        }
        if (typeof LapScoreAPI.getConfigurationsByFamily !== 'function') return;

        const candidates = await LapScoreAPI.getConfigurationsByFamily('Apple', familyName);
        const modalElNow = document.getElementById('modalNumber');
        const brandElNow = document.getElementById('brand');
        const famElNow = document.getElementById('laptopFamily');
        if (brandElNow?.value !== 'Apple' || famElNow?.value !== familyName) return;
        if (!candidates || candidates.length === 0) {
            _hideAppleSeriesPicker();
            return;
        }

        _renderAppleSeriesPicker(familyName, candidates, _lastConfigId || null);

        if (modalElNow && modalElNow.value && modalElNow.value !== 'Other' && modalElNow.value !== 'Unknown / Not Sure') {
            return;
        }

        // Wait briefly so rapid programmatic `laptopFamily` -> `modalNumber` updates take priority cleanly
        const delayMs = candidates.length === 1 ? 40 : 160;
        _seriesTimer = setTimeout(() => {
            const modalEl = document.getElementById('modalNumber');
            const brandEl = document.getElementById('brand');
            const famEl = document.getElementById('laptopFamily');
            const isPop = typeof LapScoreFormPopulation !== 'undefined' && LapScoreFormPopulation.isPopulating;
            if (isPop || brandEl?.value !== 'Apple' || famEl?.value !== familyName) return;
            if (modalEl && modalEl.value && modalEl.value !== 'Other' && modalEl.value !== 'Unknown / Not Sure') return;

            const chosen = candidates[0];
            if (chosen?.configurationId) {
                handleModelNumberChange(chosen.lookupValue, chosen.configurationId);
            }
        }, delayMs);
    }

    function _clearActiveAutofillState() {
        clearTimeout(_debounceTimer);
        clearTimeout(_seriesTimer);
        _requestSeq++;
        _lastConfigId = null;
        _lastResult = null;
        _hideAutofillBadge();
        if (typeof LapScoreStatus.hideStatus === 'function') {
            LapScoreStatus.hideStatus();
        } else {
            const statusContainer = document.getElementById('autofill-status-container');
            if (statusContainer) statusContainer.classList.add('hidden');
        }
    }

    function _attachModelNumberListener() {
        const modalNumber = document.getElementById('modalNumber');
        if (!modalNumber) {
            console.warn('[LapScore Controller] #modalNumber element not found');
            return;
        }
        if (modalNumber.dataset.lapscoreBound) return;
        modalNumber.dataset.lapscoreBound = '1';

        modalNumber.addEventListener('change', (e) => {
            clearTimeout(_seriesTimer);
            if (typeof LapScoreFormPopulation !== 'undefined' && LapScoreFormPopulation.isPopulating) return;
            const value = e.target.value;
            clearTimeout(_debounceTimer);
            if (!value || value === 'Other' || value === 'Unknown / Not Sure') {
                _clearActiveAutofillState();
                return;
            }

            // Debounce rapid changes
            _debounceTimer = setTimeout(() => {
                handleModelNumberChange(value);
            }, _config.debounceMs);
        });
    }

    function _attachDynamicListeners() {
        if (_listenersAttached) return;
        _listenersAttached = true;

        // On brand change — try loading families from DB and reset stale autofill status on manual edit
        const brand = document.getElementById('brand');
        if (brand) {
            brand.addEventListener('change', (e) => {
                if (typeof LapScoreFormPopulation === 'undefined' || !LapScoreFormPopulation.isPopulating) {
                    _clearActiveAutofillState();
                    _hideAppleSeriesPicker();
                }
                if (e.target.value) _tryLoadFamiliesFromDB(e.target.value);
            });
        }

        // On family change — try loading model numbers from DB and trigger MacBook series-first helper
        const family = document.getElementById('laptopFamily');
        if (family) {
            family.addEventListener('change', (e) => {
                const isPop = typeof LapScoreFormPopulation !== 'undefined' && LapScoreFormPopulation.isPopulating;
                if (!isPop) {
                    _clearActiveAutofillState();
                    _hideAppleSeriesPicker();
                }
                const brandEl = document.getElementById('brand');
                if (e.target.value && brandEl?.value) {
                    _tryLoadModelNumbersFromDB(brandEl.value, e.target.value);
                    if (!isPop && brandEl.value === 'Apple') {
                        _handleAppleFamilySelected(e.target.value);
                    }
                }
            });
        }
    }

    function _escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    function _updateDbCountBadge() {
        const pill = document.getElementById('autofill-db-count');
        if (!pill || typeof LapScoreAPI.getStatus !== 'function') return;
        const st = LapScoreAPI.getStatus();
        if (st?.totalConfigurations > 0) {
            pill.textContent = `${st.totalConfigurations.toLocaleString()} Indexed Configs · ${st.totalBrands} Brands`;
        }
    }

    function _attachSmartSearchListeners() {
        const input = document.getElementById('autofill-search-input');
        const resultsEl = document.getElementById('autofill-search-results');
        const clearBtn = document.getElementById('autofill-search-clear');
        if (!input || !resultsEl || input.dataset.lapscoreBound) return;
        input.dataset.lapscoreBound = '1';

        let searchTimer = null;
        let currentItems = [];
        let activeIdx = -1;

        const closeResults = () => {
            resultsEl.classList.add('hidden');
            resultsEl.innerHTML = '';
            currentItems = [];
            activeIdx = -1;
        };

        const highlightItem = (idx) => {
            const buttons = resultsEl.querySelectorAll('[data-search-idx]');
            buttons.forEach((btn, i) => {
                btn.classList.toggle('bg-blue-50', i === idx);
                btn.classList.toggle('dark:bg-blue-900/30', i === idx);
            });
            activeIdx = idx;
        };

        const selectItem = (item) => {
            if (!item) return;
            closeResults();
            input.value = `${item.brandName ? item.brandName + ' ' : ''}${item.familyName || ''} · ${item.lookupValue}`;
            if (clearBtn) clearBtn.classList.remove('hidden');
            handleModelNumberChange(item.lookupValue, item.configurationId);
        };

        const renderResults = (items, query) => {
            currentItems = items;
            activeIdx = -1;
            if (!items || items.length === 0) {
                resultsEl.innerHTML = `<div class="px-4 py-3 text-xs text-slate-500 dark:text-neutral-400">No matching laptops found for &ldquo;${_escapeHtml(query)}&rdquo;. Try model code (e.g. A3240, GU605MV) or CPU/GPU keywords.</div>`;
                resultsEl.classList.remove('hidden');
                return;
            }
            resultsEl.innerHTML = items.map((item, idx) => {
                const s = item.summary || {};
                const isWeb = s.verificationStatus === 'verified';
                const verifTag = isWeb
                    ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">✓ Web-Verified</span>`
                    : `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300">◈ Verified DB</span>`;
                return `
                    <button type="button" data-search-idx="${idx}" data-config-id="${_escapeHtml(item.configurationId || '')}"
                        class="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-neutral-800/80 transition-colors focus:outline-none">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="font-semibold text-sm text-slate-900 dark:text-white">${_escapeHtml(s.displayName || item.lookupValue)}</span>
                            <div class="flex items-center gap-1.5">
                                ${s.modelYear ? `<span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300">${_escapeHtml(String(s.modelYear))}</span>` : ''}
                                ${verifTag}
                            </div>
                        </div>
                        <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-neutral-400 mt-1">
                            <span class="truncate">${_escapeHtml([s.cpuSummary, s.gpuSummary, s.ramStorageSummary].filter(Boolean).join(' · '))}</span>
                            ${s.priceFormatted ? `<span class="font-semibold text-slate-800 dark:text-neutral-200 shrink-0">${_escapeHtml(s.priceFormatted)}</span>` : ''}
                        </div>
                    </button>`;
            }).join('');
            resultsEl.classList.remove('hidden');

            resultsEl.querySelectorAll('[data-search-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-search-idx'), 10);
                    selectItem(currentItems[idx]);
                });
            });
        };

        input.addEventListener('input', () => {
            const q = input.value.trim();
            if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);
            clearTimeout(searchTimer);
            if (q.length < 2) {
                closeResults();
                return;
            }
            searchTimer = setTimeout(async () => {
                if (typeof LapScoreAPI.smartSearch !== 'function') return;
                const brandEl = document.getElementById('brand');
                const preferredBrand = brandEl?.value || '';
                const items = await LapScoreAPI.smartSearch(q, { preferredBrand, limit: 15 });
                renderResults(items, q);
            }, 140);
        });

        input.addEventListener('keydown', (e) => {
            if (resultsEl.classList.contains('hidden')) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                highlightItem(Math.min(activeIdx + 1, currentItems.length - 1));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                highlightItem(Math.max(activeIdx - 1, 0));
            } else if (e.key === 'Enter' && currentItems.length > 0) {
                e.preventDefault();
                selectItem(currentItems[activeIdx >= 0 ? activeIdx : 0]);
            } else if (e.key === 'Escape') {
                closeResults();
            }
        });

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                input.value = '';
                clearBtn.classList.add('hidden');
                closeResults();
                input.focus();
            });
        }

        document.addEventListener('click', (e) => {
            if (!resultsEl.contains(e.target) && e.target !== input) {
                closeResults();
            }
        });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PRIMARY WORKFLOW: handleModelNumberChange & _applyConfiguration
    // ═══════════════════════════════════════════════════════════════════════════

    async function _applyConfiguration(fullConfig, configurationId, seq, modelLabel) {
        if (seq !== _requestSeq) return false;

        if (!fullConfig) {
            LapScoreStatus.updateStatus('DATABASE_ERROR', {
                errorMessage: 'Configuration data could not be loaded.'
            });
            return false;
        }

        // Validate resolved configuration before applying autofill
        let validationWarnings = [];
        if (typeof LapScoreValidation !== 'undefined' && typeof LapScoreValidation.validateBeforeAutofill === 'function') {
            const validation = LapScoreValidation.validateBeforeAutofill(fullConfig);
            validationWarnings = validation.warnings || [];
            if (!validation.canProceed) {
                LapScoreStatus.updateStatus('DATABASE_ERROR', {
                    errorMessage: validation.blockers.join('; ')
                });
                return false;
            }
        }

        const proToggle = document.getElementById('proModeToggle');
        const proMode = proToggle ? proToggle.checked : false;

        const result = await LapScoreFormPopulation.populateForm(fullConfig, proMode);
        if (seq !== _requestSeq) return false;
        _lastResult = result;
        _lastConfigId = configurationId;

        const completeness = LapScoreStatus.calculateCompleteness(result);
        const confidence = LapScoreStatus.calculateConfidence(fullConfig);
        const summary = typeof LapScoreAPI.formatCandidateSummary === 'function'
            ? LapScoreAPI.formatCandidateSummary(fullConfig)
            : null;

        const statusPayload = {
            fieldsMatched: result.fieldsPopulated.length,
            fieldsUnavailable: result.fieldsMissing.length + result.fieldsUnknown.length + result.errors.length,
            completeness: completeness.completeness,
            summary,
            verificationStatus: confidence.verificationStatus,
            confidenceLevel: confidence.percentage,
            dataSource: confidence.source,
            validationWarnings
        };

        if (result.fieldsPopulated.length === 0) {
            LapScoreStatus.updateStatus('NO_MATCH');
        } else if (result.fieldsMissing.length === 0 && result.fieldsUnknown.length === 0 && result.errors.length === 0) {
            statusPayload.fieldsUnavailable = 0;
            LapScoreStatus.updateStatus('AUTOFILLED', statusPayload);
        } else {
            LapScoreStatus.updateStatus('PARTIALLY_AUTOFILLED', statusPayload);
        }

        _showAutofillBadge(result.fieldsPopulated.length);

        if (fullConfig?.brand?.brandName === 'Apple' && fullConfig?.family?.familyName && typeof LapScoreAPI.getConfigurationsByFamily === 'function') {
            LapScoreAPI.getConfigurationsByFamily('Apple', fullConfig.family.familyName).then(candidates => {
                if (seq === _requestSeq && document.getElementById('brand')?.value === 'Apple') {
                    _renderAppleSeriesPicker(fullConfig.family.familyName, candidates, configurationId);
                }
            }).catch(() => {});
        } else {
            _hideAppleSeriesPicker();
        }

        console.log('[LapScore Controller] ✅ Autofill complete:', {
            model: modelLabel,
            populated: result.fieldsPopulated.length,
            missing: result.fieldsMissing.length,
            completeness: completeness.completeness + '%',
            confidence: confidence.level
        });
        return true;
    }

    /**
     * The primary autofill trigger.
     *
     * @param {string} modelNumber — raw model number from dropdown or search
     * @param {string|null} [explicitConfigId] — direct configuration ID when pre-selected
     */
    async function handleModelNumberChange(modelNumber, explicitConfigId = null) {
        if (!modelNumber && !explicitConfigId) return;

        const seq = ++_requestSeq;
        clearTimeout(_debounceTimer);
        if (typeof LapScoreStatus.closeVariantSelector === 'function') {
            LapScoreStatus.closeVariantSelector();
        }

        const brandEl = document.getElementById('brand');
        const selectedBrand = brandEl?.value || '';

        LapScoreStatus.updateStatus('SEARCHING');

        try {
            let configurationId = explicitConfigId || null;

            if (!configurationId) {
                let searchResult = await LapScoreAPI.searchByModelNumber(modelNumber, selectedBrand);
                if (seq !== _requestSeq) return;

                if (searchResult.status === 'none' && selectedBrand) {
                    searchResult = await LapScoreAPI.searchByModelNumber(modelNumber, '');
                    if (seq !== _requestSeq) return;
                }

                if (searchResult.status === 'none') {
                    LapScoreStatus.updateStatus('NO_MATCH');
                    console.log('[LapScore Controller] No database match for:', modelNumber);
                    return;
                }

                if (searchResult.status === 'exact' || searchResult.status === 'normalized' ||
                    searchResult.status === 'sku' || searchResult.status === 'variant') {
                    configurationId = searchResult.results[0].configurationId;
                    LapScoreStatus.updateStatus('FOUND');
                } else if (searchResult.status === 'multiple') {
                    const familyEl = document.getElementById('laptopFamily');
                    const selectedFamily = familyEl?.value || '';
                    const familyMatches = (selectedFamily && selectedFamily !== 'Other' && selectedFamily !== 'Unknown / Not Sure')
                        ? searchResult.results.filter(r => r.familyName === selectedFamily)
                        : [];

                    if (familyMatches.length === 1) {
                        configurationId = familyMatches[0].configurationId;
                        LapScoreStatus.updateStatus('FOUND');
                    } else {
                        const candidates = familyMatches.length > 1 ? familyMatches : searchResult.results;
                        const enriched = typeof LapScoreAPI.enrichCandidateSummaries === 'function'
                            ? await LapScoreAPI.enrichCandidateSummaries(candidates)
                            : candidates;
                        if (seq !== _requestSeq) return;

                        LapScoreStatus.updateStatus('MULTIPLE_VARIANTS', { variants: enriched });
                        configurationId = await LapScoreStatus.showVariantSelector(enriched);
                        if (seq !== _requestSeq) return;
                        if (!configurationId) {
                            if (typeof LapScoreStatus.hideStatus === 'function') LapScoreStatus.hideStatus();
                            else LapScoreStatus.updateStatus('IDLE');
                            return;
                        }
                        LapScoreStatus.updateStatus('FOUND');
                    }
                }
            }

            if (!configurationId) {
                LapScoreStatus.updateStatus('NO_MATCH');
                return;
            }

            const fullConfig = await LapScoreAPI.getConfiguration(configurationId);
            await _applyConfiguration(fullConfig, configurationId, seq, modelNumber || configurationId);

        } catch (err) {
            if (seq !== _requestSeq) return;
            console.error('[LapScore Controller] Autofill error:', err);
            LapScoreStatus.updateStatus('DATABASE_ERROR', {
                errorMessage: err.message || 'An unexpected error occurred.'
            });
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // DYNAMIC DROPDOWN LOADING (DB-backed, non-destructive)
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Try to populate brands from the database.
     * If the database has brands, append them to the existing dropdown.
     * Does NOT remove existing hard-coded brands.
     */
    async function _tryPopulateBrandsFromDB() {
        try {
            const brands = await LapScoreAPI.getBrands();
            if (!brands || brands.length === 0) return;

            const select = document.getElementById('brand');
            if (!select) return;

            const existing = new Set();
            for (const opt of select.options) existing.add(opt.value);

            for (const brand of brands) {
                const name = brand.brandName;
                if (name && !existing.has(name)) {
                    const opt = document.createElement('option');
                    opt.value = name;
                    opt.textContent = name;
                    // Insert before "Other" if exists
                    const other = Array.from(select.options).find(o => o.value === 'Other');
                    if (other) select.insertBefore(opt, other);
                    else select.add(opt);
                }
            }
        } catch (e) { /* silently ignore — fallback to existing options */ }
    }

    /**
     * Try to load families from DB for a given brand.
     * Appends new families without removing existing hard-coded ones.
     */
    async function _tryLoadFamiliesFromDB(brandName) {
        try {
            const families = await LapScoreAPI.getFamilies(brandName);
            if (!families || families.length === 0) return;

            const select = document.getElementById('laptopFamily');
            if (!select) return;

            const existing = new Set();
            for (const opt of select.options) existing.add(opt.value);

            for (const fam of families) {
                if (fam.familyName && !existing.has(fam.familyName)) {
                    const opt = document.createElement('option');
                    opt.value = fam.familyName;
                    opt.textContent = fam.familyName;
                    const other = Array.from(select.options).find(o => o.value === 'Other');
                    if (other) select.insertBefore(opt, other);
                    else select.add(opt);
                }
            }
        } catch (e) { /* silent */ }
    }

    /**
     * Try to load model numbers from DB for a brand + family.
     * Appends new models without removing existing ones.
     */
    async function _tryLoadModelNumbersFromDB(brandName, familyName) {
        try {
            const models = await LapScoreAPI.getModelNumbers(brandName, familyName);
            if (!models || models.length === 0) return;

            const select = document.getElementById('modalNumber');
            if (!select) return;

            const existingOpts = new Map();
            for (const opt of select.options) existingOpts.set(opt.value, opt);

            for (const model of models) {
                const num = model.modelNumber;
                if (!num) continue;
                const existingOpt = existingOpts.get(num);
                if (existingOpt) {
                    if (model.displayLabel && model.displayLabel !== num) {
                        existingOpt.textContent = model.displayLabel;
                    }
                } else {
                    const opt = document.createElement('option');
                    opt.value = num;
                    opt.textContent = model.displayLabel || num;
                    const other = Array.from(select.options).find(o => o.value === 'Other');
                    if (other) select.insertBefore(opt, other);
                    else select.add(opt);
                    existingOpts.set(num, opt);
                }
            }
        } catch (e) { /* silent */ }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // UI HELPERS
    // ═══════════════════════════════════════════════════════════════════════════

    function _showAutofillBadge(fieldCount) {
        const badge = document.getElementById('autofill-badge');
        if (!badge) return;

        clearTimeout(_badgeTimer);
        badge.textContent = `AI Auto-Fill Active — ${fieldCount} fields populated`;
        badge.style.display = '';
        badge.classList.remove('hidden');

        _badgeTimer = setTimeout(() => {
            badge.classList.add('hidden');
            badge.style.display = '';
        }, 8000);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // RESET
    // ───────────────────────────────────────────────────────────────────────────

    function reset() {
        _requestSeq++;
        _lastConfigId = null;
        _lastResult = null;
        clearTimeout(_debounceTimer);
        clearTimeout(_badgeTimer);
        _hideAppleSeriesPicker();
        LapScoreFormPopulation.reset();
        if (typeof LapScoreStatus.hideStatus === 'function') {
            LapScoreStatus.hideStatus();
        } else {
            LapScoreStatus.updateStatus('IDLE');
            const statusContainer = document.getElementById('autofill-status-container');
            if (statusContainer) statusContainer.classList.add('hidden');
        }

        const badge = document.getElementById('autofill-badge');
        if (badge) {
            badge.classList.add('hidden');
            badge.style.display = '';
        }

        const searchInput = document.getElementById('autofill-search-input');
        if (searchInput) searchInput.value = '';
        const searchClear = document.getElementById('autofill-search-clear');
        if (searchClear) searchClear.classList.add('hidden');
        const searchResults = document.getElementById('autofill-search-results');
        if (searchResults) {
            searchResults.classList.add('hidden');
            searchResults.innerHTML = '';
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PUBLIC API
    // ═══════════════════════════════════════════════════════════════════════════
    return {
        init,
        reset,
        handleModelNumberChange,
        triggerAutofill: handleModelNumberChange,

        // Expose individual functions for external use
        loadBrands:             _tryPopulateBrandsFromDB,
        loadLaptopFamilies:     _tryLoadFamiliesFromDB,
        loadModelNumbers:       _tryLoadModelNumbersFromDB,

        // State
        get initialized() { return _initialized; },
        get lastConfigId() { return _lastConfigId; },
        get lastResult() { return _lastResult; },
        getState() {
            return {
                initialized: _initialized,
                lastConfigId: _lastConfigId,
                lastResult: _lastResult
            };
        },

        // Config
        configure(opts) { Object.assign(_config, opts); }
    };

})();

// ═══════════════════════════════════════════════════════════════════════════════
// AUTO-INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════════
if (typeof window !== 'undefined') {
    window.LapScoreAutofillController = LapScoreAutofillController;

    const _autoInit = () => {
        LapScoreAutofillController.init().then(ok => {
            if (ok) console.log('[LapScore] 🚀 Model-Number Autofill System ready.');
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', _autoInit);
    } else {
        _autoInit();
    }
}

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreAutofillController;
