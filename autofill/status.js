/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Autofill Status & Completeness System
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Professional status indicator + data completeness calculation.
 *
 * States:
 *   idle | searching | found | autofilled | partiallyAutofilled |
 *   noMatch | multipleVariants | databaseError
 *
 * Completeness:
 *   populated_supported_fields / applicable_supported_fields × 100
 *
 * ZERO laptop data. Logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreStatus = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // STATUS DEFINITIONS
    // ─────────────────────────────────────────────────────────────────────────
    const STATUS = {
        IDLE:                { code: 'idle',               icon: '○',  color: 'gray',    label: 'Ready' },
        SEARCHING:           { code: 'searching',          icon: '◌',  color: 'blue',    label: 'Searching...' },
        FOUND:               { code: 'found',              icon: '●',  color: 'green',   label: 'Laptop Found' },
        AUTOFILLED:          { code: 'autofilled',         icon: '✓',  color: 'green',   label: 'Specifications Auto-Filled' },
        PARTIALLY_AUTOFILLED:{ code: 'partiallyAutofilled',icon: '◐',  color: 'yellow',  label: 'Partially Auto-Filled' },
        NO_MATCH:            { code: 'noMatch',            icon: '✕',  color: 'red',     label: 'No Exact Match Found' },
        MULTIPLE_VARIANTS:   { code: 'multipleVariants',   icon: '◈',  color: 'orange',  label: 'Multiple Variants Found' },
        DATABASE_ERROR:      { code: 'databaseError',      icon: '⚠',  color: 'red',     label: 'Database Error' }
    };

    let _currentStatus = STATUS.IDLE;
    let _statusContainerId = 'autofill-status-container';
    let _activeVariantCleanup = null;

    // ─────────────────────────────────────────────────────────────────────────
    // STATUS UPDATE
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Update the autofill status.
     * @param {string} statusCode — one of STATUS keys
     * @param {Object} [details] — additional info
     *   details.fieldsMatched
     *   details.fieldsUnavailable
     *   details.completeness
     *   details.confidence
     *   details.variants (for multipleVariants)
     *   details.errorMessage
     */
    function updateStatus(statusCode, details = {}) {
        _currentStatus = STATUS[statusCode] || STATUS.IDLE;
        _renderStatus(_currentStatus, details);
        return _currentStatus;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // COMPLETENESS CALCULATION
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Calculate data completeness from a population result.
     *
     * Formula:
     *   completeness = populated / (populated + missing) × 100
     *
     * Skipped and not_applicable fields are excluded from the denominator.
     *
     * @param {Object} populationResult — from LapScoreFormPopulation.populateForm()
     * @returns {Object} { completeness, populated, missing, skipped, unknown, notApplicable, confidence, summary }
     */
    function calculateCompleteness(populationResult) {
        if (!populationResult) {
            return _emptyCompleteness();
        }

        const populated      = populationResult.fieldsPopulated?.length || 0;
        const missing         = populationResult.fieldsMissing?.length || 0;
        const unknown         = populationResult.fieldsUnknown?.length || 0;
        const notApplicable   = populationResult.fieldsNotApplicable?.length || 0;
        const skipped         = populationResult.fieldsSkipped?.length || 0;
        const errors          = populationResult.errors?.length || 0;

        // Applicable = populated + missing + unknown (NOT skipped/notApplicable)
        const applicable = populated + missing + unknown;
        const completeness = applicable > 0 ? Math.round((populated / applicable) * 100) : 0;

        // Confidence is based on database metadata (not invented)
        // We only report what the database tells us
        const confidence = null; // Must come from verificationStatus, not computed here

        const summary = _buildSummary(populated, missing, unknown, notApplicable, completeness);

        return {
            completeness,
            populated,
            missing,
            unknown,
            notApplicable,
            skipped,
            errors,
            confidence,
            summary,
            details: {
                populatedFields:     populationResult.fieldsPopulated || [],
                missingFields:       populationResult.fieldsMissing || [],
                unknownFields:       populationResult.fieldsUnknown || [],
                notApplicableFields: populationResult.fieldsNotApplicable || [],
                skippedFields:       populationResult.fieldsSkipped || [],
                errorDetails:        populationResult.errors || []
            }
        };
    }

    /**
     * Calculate autofill confidence from database verification metadata.
     * This does NOT invent confidence — it reads from the config's verificationStatus.
     *
     * @param {Object} fullConfig — resolved configuration
     * @returns {Object} { level, percentage, source }
     */
    function calculateConfidence(fullConfig) {
        const config = fullConfig?.config;
        if (!config) return { level: 'unknown', percentage: null, source: null };

        const status = config.verificationStatus || 'unverified';
        const dbConfidence = config.confidenceLevel;
        const dbCompleteness = config.completenessPercentage;

        let level;
        let percentage;

        if (dbConfidence !== null && dbConfidence !== undefined) {
            // Use database-provided confidence
            percentage = dbConfidence;
            level = dbConfidence >= 80 ? 'high' : dbConfidence >= 50 ? 'medium' : 'low';
        } else {
            // Derive from verification status
            switch (status) {
                case 'verified':           level = 'high';    percentage = 95; break;
                case 'partially_verified': level = 'medium';  percentage = 70; break;
                case 'unverified':         level = 'low';     percentage = 40; break;
                case 'deprecated':         level = 'none';    percentage = 10; break;
                default:                   level = 'unknown';  percentage = null;
            }
        }

        return {
            level,
            percentage,
            source: config.dataSource || null,
            verificationStatus: status
        };
    }

    function _buildSummary(populated, missing, unknown, notApplicable, completeness) {
        const lines = [];

        if (populated > 0) lines.push(`✓ ${populated} Fields Matched`);
        if (missing > 0)   lines.push(`⚠ ${missing} Fields Unavailable`);
        if (unknown > 0)   lines.push(`? ${unknown} Fields Unknown`);
        if (notApplicable > 0) lines.push(`— ${notApplicable} Fields Not Applicable`);
        lines.push(`◉ Data Completeness: ${completeness}%`);

        return lines;
    }

    function _emptyCompleteness() {
        return {
            completeness: 0, populated: 0, missing: 0, unknown: 0,
            notApplicable: 0, skipped: 0, errors: 0, confidence: null,
            summary: ['○ No data loaded'], details: {}
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // STATUS RENDERING
    // ─────────────────────────────────────────────────────────────────────────

    function _verificationBadge(details) {
        const s = details.summary || {};
        const status = details.verificationStatus || s.verificationStatus || '';
        const source = details.dataSource || s.dataSource || '';
        const conf = details.confidenceLevel ?? s.confidenceLevel;
        if (!status && !source) return '';

        const isWeb = status === 'verified';
        const pillCls = isWeb
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
            : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
        const label = isWeb ? '✓ Official OEM Spec (Web-Verified)' : '◈ OEM Registry (Silicon-Checked)';
        const confText = (conf !== null && conf !== undefined) ? ` · ${conf}%` : '';

        let srcHtml = '';
        if (s.sourceUrl) {
            srcHtml = `<a href="${_escapeHtml(s.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="underline hover:opacity-80 text-[11px] opacity-80">OEM Docs ↗</a>`;
        } else if (source) {
            srcHtml = `<span class="text-[11px] opacity-75">${_escapeHtml(source)}</span>`;
        }
        return `
            <div class="flex flex-wrap items-center gap-2 mt-1.5">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${pillCls}">${label}${confText}</span>
                ${srcHtml}
            </div>`;
    }

    function _renderStatus(status, details) {
        const container = document.getElementById(_statusContainerId);
        if (!container) return;

        // Color mapping for Tailwind-compatible classes
        const colorMap = {
            gray:   { bg: 'bg-slate-100 dark:bg-neutral-800',   text: 'text-slate-600 dark:text-neutral-400',   border: 'border-slate-300 dark:border-neutral-700' },
            blue:   { bg: 'bg-blue-50 dark:bg-blue-900/20',     text: 'text-blue-700 dark:text-blue-400',       border: 'border-blue-300 dark:border-blue-800' },
            green:  { bg: 'bg-green-50 dark:bg-green-900/20',   text: 'text-green-700 dark:text-green-400',     border: 'border-green-300 dark:border-green-800' },
            yellow: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-700 dark:text-yellow-400',   border: 'border-yellow-300 dark:border-yellow-800' },
            orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400',   border: 'border-orange-300 dark:border-orange-800' },
            red:    { bg: 'bg-red-50 dark:bg-red-900/20',       text: 'text-red-700 dark:text-red-400',         border: 'border-red-300 dark:border-red-800' }
        };

        const colors = colorMap[status.color] || colorMap.gray;
        const s = details.summary || null;

        let html = `
            <div class="rounded-xl border ${colors.border} ${colors.bg} px-4 py-3 transition-all duration-300">
                <div class="flex items-start justify-between gap-2 flex-wrap">
                    <div class="flex items-center gap-2 ${colors.text}">
                        <span class="text-lg font-bold">${status.icon}</span>
                        <span class="font-semibold text-sm">${status.label}</span>
                    </div>
                    ${s?.modelYear || s?.operatingSystem || s?.priceFormatted ? `
                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                            ${s.modelYear ? `<span class="px-2 py-0.5 rounded bg-white/70 dark:bg-neutral-900/70 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-700">${_escapeHtml(String(s.modelYear))}</span>` : ''}
                            ${s.operatingSystem ? `<span class="px-2 py-0.5 rounded bg-white/70 dark:bg-neutral-900/70 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-700">${_escapeHtml(s.operatingSystem)}</span>` : ''}
                            ${s.priceFormatted ? `<span class="px-2 py-0.5 rounded bg-white/70 dark:bg-neutral-900/70 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-neutral-700">${_escapeHtml(s.priceFormatted)}</span>` : ''}
                        </div>` : ''}
                </div>`;

        if (s?.displayName) {
            html += `<div class="mt-1 text-xs font-semibold text-slate-800 dark:text-neutral-200">${_escapeHtml(s.displayName)}</div>`;
        }
        html += _verificationBadge(details);

        // Detail lines (preserving standard counters)
        if (details.fieldsMatched !== undefined || details.fieldsUnavailable !== undefined) {
            html += `<div class="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs ${colors.text} opacity-85">`;
            if (details.fieldsMatched > 0)
                html += `<span>✓ ${details.fieldsMatched} Fields Matched</span>`;
            if (details.fieldsUnavailable > 0)
                html += `<span>⚠ ${details.fieldsUnavailable} Fields Unavailable</span>`;
            if (details.completeness !== undefined)
                html += `<span>◉ Data Completeness: ${details.completeness}%</span>`;
            if (s?.wifiStandard)
                html += `<span>◌ ${_escapeHtml(s.wifiStandard)}${s.portsCount ? ` · ${s.portsCount} Ports` : ''}</span>`;
            html += `</div>`;
        }

        if (Array.isArray(details.validationWarnings) && details.validationWarnings.length > 0) {
            html += `<div class="mt-1.5 text-[11px] text-amber-700 dark:text-amber-300">Note: ${_escapeHtml(details.validationWarnings.join(' · '))}</div>`;
        }

        // Error message
        if (details.errorMessage) {
            html += `<div class="mt-2 text-xs text-red-600 dark:text-red-400">${_escapeHtml(details.errorMessage)}</div>`;
        }

        html += `</div>`;
        container.innerHTML = html;
        container.classList.remove('hidden');
    }

    function _escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // VARIANT SELECTOR UI
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Show a variant selection modal when multiple configurations exist.
     * Returns a Promise that resolves to the selected configurationId.
     *
     * @param {Array} variants — array of lookup results (optionally enriched with .summary)
     * @returns {Promise<string|null>} selected configurationId or null
     */
    function closeVariantSelector() {
        if (typeof _activeVariantCleanup === 'function') {
            _activeVariantCleanup(null);
        } else {
            const existing = document.getElementById('autofill-variant-overlay');
            if (existing) existing.remove();
        }
    }

    function _renderVariantCard(v, i) {
        const s = v.summary || {};
        const title = s.displayName || v.displayLabel || v.lookupValue || ('Variant ' + (i + 1));
        const isWeb = s.verificationStatus === 'verified';
        const verifBadge = s.verificationStatus
            ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${isWeb ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300'}">${isWeb ? '✓ Web-Verified' : '◈ Verified DB'}</span>`
            : '';
        const specGrid = (s.cpuSummary || s.gpuSummary || s.ramStorageSummary || s.displaySummary) ? `
            <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-600 dark:text-neutral-300">
                ${s.cpuSummary ? `<div><span class="opacity-65">CPU:</span> ${_escapeHtml(s.cpuSummary)}</div>` : ''}
                ${s.gpuSummary ? `<div><span class="opacity-65">GPU:</span> ${_escapeHtml(s.gpuSummary)}</div>` : ''}
                ${s.ramStorageSummary ? `<div><span class="opacity-65">Mem/SSD:</span> ${_escapeHtml(s.ramStorageSummary)}</div>` : ''}
                ${s.displaySummary ? `<div><span class="opacity-65">Display:</span> ${_escapeHtml(s.displaySummary)}</div>` : ''}
            </div>` : '';

        return `
            <button class="variant-option w-full text-left px-4 py-3 rounded-xl border border-slate-200 dark:border-neutral-700 
                hover:border-blue-500 hover:bg-blue-50/70 dark:hover:bg-blue-900/20 transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-blue-500" 
                data-index="${i}" data-config-id="${_escapeHtml(v.configurationId || '')}">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                    <div class="font-semibold text-sm text-slate-900 dark:text-white">${_escapeHtml(title)}</div>
                    <div class="flex items-center gap-1.5">
                        ${s.modelYear ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300">${_escapeHtml(String(s.modelYear))}</span>` : ''}
                        ${verifBadge}
                    </div>
                </div>
                ${specGrid}
                <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-neutral-400 mt-1.5 pt-1 border-t border-slate-100 dark:border-neutral-800">
                    <span>${_escapeHtml([v.brandName, v.familyName, s.operatingSystem].filter(Boolean).join(' · '))}</span>
                    ${s.priceFormatted ? `<span class="font-semibold text-slate-800 dark:text-neutral-200">${_escapeHtml(s.priceFormatted)}</span>` : ''}
                </div>
            </button>`;
    }

    function showVariantSelector(variants) {
        closeVariantSelector();
        return new Promise((resolve) => {
            const overlay = document.createElement('div');
            overlay.id = 'autofill-variant-overlay';
            overlay.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4';
            overlay.style.animation = 'fadeIn 0.2s ease';

            const listHtml = variants.map((v, i) => _renderVariantCard(v, i)).join('');

            overlay.innerHTML = `
                <div class="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-xl w-full max-h-[85vh] overflow-hidden border border-slate-200 dark:border-neutral-800">
                    <div class="px-6 py-4 border-b border-slate-200 dark:border-neutral-800">
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white">Multiple Configurations Found (${variants.length})</h3>
                        <p class="text-xs text-slate-500 dark:text-neutral-400 mt-1">Compare hardware specs and select the exact laptop configuration to auto-fill.</p>
                    </div>
                    <div class="px-6 py-4 space-y-2.5 overflow-y-auto max-h-[60vh]">
                        ${listHtml}
                    </div>
                    <div class="px-6 py-3 border-t border-slate-200 dark:border-neutral-800 flex justify-end">
                        <button id="variant-cancel" class="px-4 py-2 text-sm font-medium text-slate-600 dark:text-neutral-400 
                            hover:text-slate-900 dark:hover:text-white transition-colors">Cancel</button>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);

            let settled = false;
            const cleanup = (val) => {
                if (settled) return;
                settled = true;
                if (_activeVariantCleanup === cleanup) _activeVariantCleanup = null;
                document.removeEventListener('keydown', onEsc);
                overlay.remove();
                resolve(val);
            };
            _activeVariantCleanup = cleanup;
            const onEsc = (e) => {
                if (e.key === 'Escape') cleanup(null);
            };
            document.addEventListener('keydown', onEsc);

            // Click handlers
            overlay.querySelectorAll('.variant-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const configId = btn.getAttribute('data-config-id');
                    cleanup(configId || null);
                });
            });

            document.getElementById('variant-cancel').addEventListener('click', () => cleanup(null));

            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) cleanup(null);
            });
        });
    }

    function hideStatus() {
        _currentStatus = STATUS.IDLE;
        closeVariantSelector();
        const container = document.getElementById(_statusContainerId);
        if (container) container.classList.add('hidden');
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PUBLIC API
    // ─────────────────────────────────────────────────────────────────────────
    return {
        STATUS,
        updateStatus,
        hideStatus,
        closeVariantSelector,
        calculateCompleteness,
        calculateConfidence,
        showVariantSelector,

        get currentStatus() { return _currentStatus; },
        setContainerId(id) { _statusContainerId = id; }
    };

})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreStatus;
if (typeof window !== 'undefined') window.LapScoreStatus = LapScoreStatus;
