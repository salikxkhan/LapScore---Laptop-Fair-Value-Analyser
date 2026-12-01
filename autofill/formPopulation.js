/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Form Population Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Orchestrates the complete autofill process:
 *   1. Receives a resolved laptop configuration
 *   2. Builds an execution plan via the dependency engine
 *   3. Iterates through the plan in dependency order
 *   4. Resolves, transforms, and sets each form field
 *   5. Triggers existing cascade events (change events)
 *   6. Tracks field states (autoFilled, userModified, missing, unknown)
 *   7. Reports completeness and status
 *
 * This engine works with the EXISTING form structure. It does NOT create
 * new fields or modify existing HTML.
 *
 * ZERO laptop data. Logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreFormPopulation = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // STATE
    // ─────────────────────────────────────────────────────────────────────────
    const _fieldStates = new Map();  // fieldKey → 'autoFilled' | 'userModified' | 'missing' | 'unknown' | 'not_applicable' | 'skipped'
    const _highlightTimers = new Map();
    let _isPopulating = false;
    let _populationAbortController = null;
    let _badgeTimer = null;

    // ─────────────────────────────────────────────────────────────────────────
    // CONFIGURATION
    // ─────────────────────────────────────────────────────────────────────────
    const _config = {
        highlightDuration: 2500,     // ms to show green highlight
        highlightColor: 'rgba(34, 197, 94, 0.3)',
        animateFields: true,
        overwriteUserValues: true,     // If false, only fills empty fields
        autoEnableProMode: true,     // Auto-enable pro if data exists
        showProModePrompt: true,     // Show "Advanced data available" prompt
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // MODULAR POPULATION FUNCTIONS
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Populate the Context section (Brand, Family, Model Number, Price).
     */
    async function populateLaptopContext(fullConfig, plan) {
        const contextSteps = plan.filter(s => s.chain === 'context' || s.key === 'laptopPrice');
        return _executeSteps(contextSteps, fullConfig);
    }

    /**
     * Populate the CPU section.
     */
    async function populateCPU(fullConfig, plan) {
        const cpuSteps = plan.filter(s => s.chain === 'cpu');
        return _executeSteps(cpuSteps, fullConfig);
    }

    /**
     * Populate the GPU section (uses correct Apple/Qualcomm/Standard chain).
     */
    async function populateGPU(fullConfig, plan) {
        const gpuChains = ['gpuStandard', 'gpuApple', 'gpuQualcomm'];
        const gpuSteps = plan.filter(s => gpuChains.includes(s.chain));
        return _executeSteps(gpuSteps, fullConfig);
    }

    /**
     * Populate the Memory & Storage section.
     */
    async function populateMemoryStorage(fullConfig, plan) {
        const memSteps = plan.filter(s => s.chain === 'memoryStorage');
        return _executeSteps(memSteps, fullConfig);
    }

    /**
     * Populate the Display, Battery & Build section.
     */
    async function populateDisplayBatteryBuild(fullConfig, plan) {
        const dispSteps = plan.filter(s => s.chain === 'displayBatteryBuild');
        return _executeSteps(dispSteps, fullConfig);
    }

    /**
     * Populate the Advanced / Pro specifications.
     */
    async function populateAdvancedSpecifications(fullConfig, plan) {
        const proSteps = plan.filter(s => s.chain === 'pro');
        return _executeSteps(proSteps, fullConfig);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // CORE POPULATION ORCHESTRATOR
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Master autofill function. Populates the entire form from a configuration.
     *
     * @param {Object} fullConfig — { config, model, brand, family, cpu, gpu, display }
     * @param {boolean} proMode — current Pro Mode state
     * @returns {Object} result — { success, fieldsPopulated, fieldsSkipped, fieldsMissing, errors }
     */
    async function populateForm(fullConfig, proMode = false) {
        if (!fullConfig) {
            return _createResult(false, 'No configuration provided');
        }

        // Abort any in-progress population
        if (_populationAbortController) {
            _populationAbortController.abort();
        }
        const currentController = new AbortController();
        _populationAbortController = currentController;
        const signal = currentController.signal;

        _isPopulating = true;
        _fieldStates.clear();

        const result = {
            success: true,
            fieldsPopulated: [],
            fieldsSkipped: [],
            fieldsMissing: [],
            fieldsNotApplicable: [],
            fieldsUnknown: [],
            errors: [],
            proDataAvailable: false
        };

        try {
            // Check if advanced data is available
            result.proDataAvailable = _hasAdvancedData(fullConfig);

            // Auto-enable Pro Mode if configured and data exists
            if (result.proDataAvailable && _config.autoEnableProMode) {
                _enableProMode();
                proMode = true;
            } else if (result.proDataAvailable && _config.showProModePrompt && !proMode) {
                _showProModePrompt();
            }

            // Build execution plan
            const plan = LapScoreDependencyEngine.buildExecutionPlan(fullConfig, proMode);
            const clearableIfUnset = new Set(['cpuGeneration', 'cpuSuffix', 'totalCores', 'tdp', 'vramType', 'gpuTgp', 'material', 'weight', 'laptopPrice']);

            // Execute in dependency order with delays
            for (const step of plan) {
                if (signal.aborted) break;

                const key = step.key;
                const mapping = LapScoreMappingEngine.getMapping(key);
                if (!mapping) {
                    result.fieldsSkipped.push(key);
                    continue;
                }

                // Check if field should be skipped
                if (LapScoreDependencyEngine.shouldSkipField(key, fullConfig, proMode)) {
                    _fieldStates.set(key, 'skipped');
                    result.fieldsSkipped.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) {
                        _clearField(key, mapping);
                    }
                    continue;
                }

                // Resolve the database value (treat missing VRAM on integrated non-Apple GPU as shared)
                let rawValue = LapScoreMappingEngine.resolveDbPath(mapping.dbPath, fullConfig);
                if (key === 'vram' && (rawValue === null || rawValue === undefined) && fullConfig?.gpu?.isDedicated === false) {
                    rawValue = 0;
                }

                // Classify the value
                const classification = LapScoreMappingEngine.classifyValue(rawValue);

                if (classification === 'missing') {
                    _fieldStates.set(key, 'missing');
                    result.fieldsMissing.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) _clearField(key, mapping);
                    continue;
                }
                if (classification === 'unknown') {
                    _fieldStates.set(key, 'unknown');
                    result.fieldsUnknown.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) _clearField(key, mapping);
                    continue;
                }
                if (classification === 'not_applicable') {
                    _fieldStates.set(key, 'not_applicable');
                    result.fieldsNotApplicable.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) _clearField(key, mapping);
                    continue;
                }

                // Check if value should be skipped by special value rules
                if (LapScoreMappingEngine.shouldSkipValue(rawValue)) {
                    _fieldStates.set(key, 'missing');
                    result.fieldsMissing.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) _clearField(key, mapping);
                    continue;
                }

                // Transform the value
                const transformed = LapScoreMappingEngine.transformValue(rawValue, key, fullConfig);
                if (transformed === null || transformed === undefined) {
                    _fieldStates.set(key, 'missing');
                    result.fieldsMissing.push(key);
                    if (_config.overwriteUserValues && clearableIfUnset.has(key)) _clearField(key, mapping);
                    continue;
                }

                // Wait brief step delay so synchronous cascade handlers settle cleanly
                if (step.delay > 0) {
                    await _delay(Math.min(step.delay, 10), signal);
                    if (signal.aborted) break;
                }

                // Handle special price population
                if (key === 'laptopPrice') {
                    _populatePrice(fullConfig);
                    _fieldStates.set(key, 'autoFilled');
                    result.fieldsPopulated.push(key);
                    continue;
                }

                // Ensure dynamic DB family/model options are loaded if not already present in select
                await _ensureDynamicOptionReady(key, transformed, mapping, fullConfig);
                if (signal.aborted) break;

                // Set the form field
                try {
                    const status = _setFieldDetailed(mapping.formId, transformed, mapping.fieldType,
                        LapScoreDependencyEngine.shouldTriggerCascade(key));
                    if (status === 'set') {
                        _fieldStates.set(key, 'autoFilled');
                        result.fieldsPopulated.push(key);

                        if (_config.animateFields) {
                            _highlightField(mapping.formId);
                        }
                    } else if (status === 'preserved') {
                        _fieldStates.set(key, 'userModified');
                        result.fieldsSkipped.push(key);
                    } else {
                        _fieldStates.set(key, 'missing');
                        result.errors.push({ field: key, error: `Option "${transformed}" not found in #${mapping.formId}` });
                    }
                } catch (err) {
                    result.errors.push({ field: key, error: err.message });
                }
            }

        } catch (err) {
            result.success = false;
            result.errors.push({ field: 'general', error: err.message });
        } finally {
            if (_populationAbortController === currentController) {
                _isPopulating = false;
                _populationAbortController = null;
            }
        }

        return result;
    }

    function _clearField(key, mapping) {
        if (key === 'laptopPrice') {
            if (typeof window !== 'undefined' && typeof window.syncPrice === 'function') {
                window.syncPrice(0);
            } else {
                const hidden = document.getElementById('laptopPriceHidden');
                if (hidden) hidden.value = '0';
            }
            return;
        }
        const el = document.getElementById(mapping.formId);
        if (el) el.value = '';
    }

    async function _ensureDynamicOptionReady(key, value, mapping, fullConfig) {
        if (mapping.fieldType !== 'select') return;
        const el = document.getElementById(mapping.formId);
        if (!el) return;
        const lower = String(value).toLowerCase();
        const exists = Array.from(el.options).some(o =>
            o.value === value || o.value.toLowerCase() === lower || o.textContent.toLowerCase().trim() === lower
        );
        if (exists) return;

        const ctrl = typeof window !== 'undefined' ? window.LapScoreAutofillController : null;
        if (!ctrl) return;
        if (key === 'laptopFamily' && fullConfig?.brand?.brandName && typeof ctrl.loadLaptopFamilies === 'function') {
            await ctrl.loadLaptopFamilies(fullConfig.brand.brandName);
        } else if (key === 'modelNumber' && fullConfig?.brand?.brandName && fullConfig?.family?.familyName && typeof ctrl.loadModelNumbers === 'function') {
            await ctrl.loadModelNumbers(fullConfig.brand.brandName, fullConfig.family.familyName);
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // FIELD SETTERS
    // ═══════════════════════════════════════════════════════════════════════════

    function _setFieldDetailed(formId, value, fieldType, triggerCascade) {
        const el = document.getElementById(formId);
        if (!el) return 'not_found';

        // Skip if field has user content and overwrite is disabled
        if (!_config.overwriteUserValues && el.value && el.value !== '') return 'preserved';

        switch (fieldType) {
            case 'select':
                return _setSelectField(el, value, triggerCascade) ? 'set' : 'not_found';
            case 'input':
                el.value = value;
                if (triggerCascade) {
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }
                return 'set';
            case 'hidden':
                el.value = value;
                el.dispatchEvent(new Event('change', { bubbles: true }));
                return 'set';
            default:
                el.value = value;
                if (triggerCascade) el.dispatchEvent(new Event('change', { bubbles: true }));
                return 'set';
        }
    }

    function _setField(formId, value, fieldType, triggerCascade) {
        return _setFieldDetailed(formId, value, fieldType, triggerCascade) === 'set';
    }

    function _setSelectField(el, value, triggerCascade) {
        // Exact match
        for (const opt of el.options) {
            if (opt.value === value) {
                el.value = value;
                if (triggerCascade) el.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        // Case-insensitive match
        const lower = (value || '').toLowerCase();
        for (const opt of el.options) {
            if (opt.value.toLowerCase() === lower) {
                el.value = opt.value;
                if (triggerCascade) el.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        // Text content match
        for (const opt of el.options) {
            if (opt.textContent.toLowerCase().trim() === lower) {
                el.value = opt.value;
                if (triggerCascade) el.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
        }

        return false;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PRICE POPULATION (special handling for slider + display + hidden)
    // ═══════════════════════════════════════════════════════════════════════════

    function _populatePrice(fullConfig) {
        const price = fullConfig?.config?.currentPrice || fullConfig?.config?.launchPrice;
        if (!price || price <= 0) return;

        // Use existing syncPrice function if available
        if (typeof window !== 'undefined' && typeof window.syncPrice === 'function') {
            window.syncPrice(price);
            return;
        }

        // Manual price population matching existing code structure
        const clamped = Math.max(0, Math.min(2000000, Math.round(price)));
        const priceSlider = document.getElementById('priceSlider');
        const priceNumInput = document.getElementById('priceNumInput');
        const priceHidden = document.getElementById('laptopPriceHidden');
        const priceDisplay = document.getElementById('priceDisplay');
        const priceFill = document.getElementById('priceFill');

        if (priceSlider) {
            priceSlider.value = Math.min(300000, clamped);
            priceSlider.dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (priceNumInput) priceNumInput.value = clamped;
        if (priceHidden) priceHidden.value = clamped;
        if (priceDisplay) {
            // Format as INR (matching existing formatINR function)
            if (clamped >= 100000) {
                const lakhs = (clamped / 100000).toFixed(clamped % 100000 === 0 ? 0 : 1);
                priceDisplay.textContent = lakhs + 'L';
            } else {
                priceDisplay.textContent = clamped.toLocaleString('en-IN');
            }
        }
        if (priceFill) {
            const pct = ((clamped - 0) / (300000 - 0)) * 100;
            priceFill.style.width = pct + '%';
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PRO MODE MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════════

    function _hasAdvancedData(fullConfig) {
        const cpu = fullConfig?.cpu;
        const config = fullConfig?.config;
        return !!(
            (cpu?.totalCores && cpu.totalCores > 0) ||
            (cpu?.tdpWatts && cpu.tdpWatts > 0) ||
            (config?.weightKg && config.weightKg > 0) ||
            (config?.gpuTgpActual && config.gpuTgpActual > 0)
        );
    }

    function _enableProMode() {
        const toggle = document.getElementById('proModeToggle');
        if (toggle && !toggle.checked) {
            toggle.checked = true;
            toggle.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    function _showProModePrompt() {
        // Show a subtle notification that advanced data is available
        const badge = document.getElementById('autofill-badge');
        if (badge) {
            clearTimeout(_badgeTimer);
            badge.textContent = '⚡ Advanced data available — Enable Pro Mode to view';
            badge.style.display = '';
            badge.classList.remove('hidden');
            _badgeTimer = setTimeout(() => {
                badge.textContent = 'AI Auto-Fill Active';
                badge.classList.add('hidden');
                badge.style.display = '';
            }, 5000);
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // UI HELPERS
    // ═══════════════════════════════════════════════════════════════════════════

    function _highlightField(formId) {
        const el = document.getElementById(formId);
        if (!el) return;

        if (_highlightTimers.has(formId)) {
            clearTimeout(_highlightTimers.get(formId));
        }

        el.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
        el.style.boxShadow = `0 0 0 3px ${_config.highlightColor}`;
        el.style.borderColor = '#22c55e';

        const timer = setTimeout(() => {
            el.style.boxShadow = '';
            el.style.borderColor = '';
            _highlightTimers.delete(formId);
        }, _config.highlightDuration);
        _highlightTimers.set(formId, timer);
    }

    function _delay(ms, signal) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(resolve, ms);
            if (signal) {
                signal.addEventListener('abort', () => {
                    clearTimeout(timer);
                    resolve(); // resolve instead of reject to avoid error noise
                }, { once: true });
            }
        });
    }

    function _createResult(success, error) {
        return {
            success,
            fieldsPopulated: [],
            fieldsSkipped: [],
            fieldsMissing: [],
            fieldsNotApplicable: [],
            fieldsUnknown: [],
            errors: error ? [{ field: 'general', error }] : [],
            proDataAvailable: false
        };
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // EXECUTE STEPS (used by modular population functions)
    // ═══════════════════════════════════════════════════════════════════════════

    async function _executeSteps(steps, fullConfig) {
        const populated = [];
        const proMode = !!document.getElementById('proModeToggle')?.checked;
        for (const step of steps) {
            const mapping = LapScoreMappingEngine.getMapping(step.key);
            if (!mapping) continue;
            if (LapScoreDependencyEngine.shouldSkipField(step.key, fullConfig, proMode)) continue;

            let rawValue = LapScoreMappingEngine.resolveDbPath(mapping.dbPath, fullConfig);
            if (step.key === 'vram' && (rawValue === null || rawValue === undefined) && fullConfig?.gpu?.isDedicated === false) {
                rawValue = 0;
            }
            const cls = LapScoreMappingEngine.classifyValue(rawValue);
            if (cls === 'missing' || cls === 'unknown' || cls === 'not_applicable') continue;
            if (LapScoreMappingEngine.shouldSkipValue(rawValue)) continue;

            const transformed = LapScoreMappingEngine.transformValue(rawValue, step.key, fullConfig);
            if (transformed === null || transformed === undefined) continue;

            if (step.delay > 0) await _delay(Math.min(step.delay, 10));

            if (step.key === 'laptopPrice') {
                _populatePrice(fullConfig);
                populated.push(step.key);
                continue;
            }

            const success = _setField(mapping.formId, transformed, mapping.fieldType,
                LapScoreDependencyEngine.shouldTriggerCascade(step.key));
            if (success) {
                populated.push(step.key);
                if (_config.animateFields) _highlightField(mapping.formId);
            }
        }
        return populated;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // USER MODIFICATION TRACKING
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Attach listeners to detect user modifications after autofill.
     * When user manually changes a field that was autofilled, its state
     * changes to 'userModified'.
     */
    function trackUserModifications() {
        const allMappings = LapScoreMappingEngine.getAllMappings();

        Object.entries(allMappings).forEach(([key, mapping]) => {
            const el = document.getElementById(mapping.formId);
            if (!el || el.dataset.lapscoreTracked) return;
            el.dataset.lapscoreTracked = '1';

            const markModified = () => {
                if (!_isPopulating && _fieldStates.get(key) === 'autoFilled') {
                    _fieldStates.set(key, 'userModified');
                }
            };
            el.addEventListener('change', markModified);
            el.addEventListener('input', markModified);
        });

        // Track user price changes via visible slider & numeric input
        ['priceSlider', 'priceNumInput'].forEach(id => {
            const priceEl = document.getElementById(id);
            if (!priceEl || priceEl.dataset.lapscoreTracked) return;
            priceEl.dataset.lapscoreTracked = '1';
            const markPriceModified = () => {
                if (!_isPopulating && _fieldStates.get('laptopPrice') === 'autoFilled') {
                    _fieldStates.set('laptopPrice', 'userModified');
                }
            };
            priceEl.addEventListener('input', markPriceModified);
            priceEl.addEventListener('change', markPriceModified);
        });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // RESET
    // ═══════════════════════════════════════════════════════════════════════════

    function reset() {
        if (_populationAbortController) {
            _populationAbortController.abort();
            _populationAbortController = null;
        }
        clearTimeout(_badgeTimer);
        for (const [formId, t] of _highlightTimers) {
            clearTimeout(t);
            const el = document.getElementById(formId);
            if (el) { el.style.boxShadow = ''; el.style.borderColor = ''; }
        }
        _highlightTimers.clear();
        _fieldStates.clear();
        _isPopulating = false;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // PUBLIC API
    // ═══════════════════════════════════════════════════════════════════════════
    return {
        // Core
        populateForm,
        reset,
        trackUserModifications,

        // Modular functions
        populateLaptopContext,
        populateCPU,
        populateGPU,
        populateMemoryStorage,
        populateDisplayBatteryBuild,
        populateAdvancedSpecifications,

        // State
        get isPopulating() { return _isPopulating; },
        get fieldStates() { return new Map(_fieldStates); },
        getFieldState(key) { return _fieldStates.get(key) || 'idle'; },

        // Config
        configure(opts) { Object.assign(_config, opts); }
    };

})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreFormPopulation;
if (typeof window !== 'undefined') window.LapScoreFormPopulation = LapScoreFormPopulation;
