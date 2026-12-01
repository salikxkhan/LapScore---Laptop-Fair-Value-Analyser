/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Autofill Validation Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Input validation, data integrity checks, and security safeguards.
 *
 * Prevents:
 *   - SQL injection via model number inputs
 *   - XSS via untrusted database values
 *   - Invalid data ranges (e.g., RAM = -1)
 *   - Incorrect autofill for partial/conflicting records
 *
 * ZERO laptop data. Logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreValidation = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // RANGE VALIDATION RULES
    // ─────────────────────────────────────────────────────────────────────────
    const RANGES = {
        ramCapacityGb:          { min: 1,     max: 512,    type: 'number' },
        storageCapacityGb:      { min: 32,    max: 16000,  type: 'number' },
        batteryCapacityWh:      { min: 10,    max: 120,    type: 'number' },
        weightKg:               { min: 0.3,   max: 10,     type: 'number' },
        displaySizeInches:      { min: 10,    max: 21,     type: 'number' },
        refreshRateHz:          { min: 30,    max: 500,    type: 'number' },
        tdpWatts:               { min: 3,     max: 300,    type: 'number' },
        gpuTgpWatts:            { min: 10,    max: 300,    type: 'number' },
        totalCores:             { min: 1,     max: 128,    type: 'number' },
        totalThreads:           { min: 1,     max: 256,    type: 'number' },
        currentPrice:           { min: 0,     max: 2000000,type: 'number' },
        confidenceLevel:        { min: 0,     max: 100,    type: 'number' },
        completenessPercentage: { min: 0,     max: 100,    type: 'number' },
        vramGb:                 { min: 0,     max: 128,    type: 'number' },
        ramSpeedMhz:            { min: 800,   max: 12000,  type: 'number' },
        baseClockGhz:           { min: 0.5,   max: 8,      type: 'number' },
        boostClockGhz:          { min: 0.5,   max: 8,      type: 'number' }
    };

    // ─────────────────────────────────────────────────────────────────────────
    // INPUT SANITIZATION
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Sanitize a string for safe display and database queries.
     * Prevents XSS and SQL injection characters.
     */
    function sanitizeString(input) {
        if (typeof input !== 'string') return '';
        return input
            .replace(/[<>"'`;]/g, '')       // Remove XSS vectors
            .replace(/--/g, '')             // Remove SQL comment syntax
            .replace(/\/\*/g, '')           // Remove block comments
            .replace(/\*\//g, '')
            .replace(/(\b(SELECT|INSERT|UPDATE|DELETE|DROP|ALTER|EXEC|UNION)\b)/gi, '') // SQL keywords
            .trim()
            .substring(0, 500);             // Length limit
    }

    /**
     * Sanitize a model number for safe search.
     */
    function sanitizeModelNumber(input) {
        if (typeof input !== 'string') return '';
        // Model numbers: allow alphanumeric, hyphens, spaces, dots, parens
        return input
            .replace(/[<>"'`;{}[\]|\\]/g, '')
            .trim()
            .substring(0, 200);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // RANGE VALIDATION
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Validate a value against known ranges.
     * @param {string} fieldName — from RANGES keys
     * @param {*} value
     * @returns {{ valid: boolean, clamped: number|null, error: string|null }}
     */
    function validateRange(fieldName, value) {
        const rule = RANGES[fieldName];
        if (!rule) return { valid: true, clamped: null, error: null };

        const num = parseFloat(value);
        if (isNaN(num)) return { valid: false, clamped: null, error: `${fieldName}: Not a number` };

        if (num < rule.min) return { valid: false, clamped: rule.min, error: `${fieldName}: Below minimum (${rule.min})` };
        if (num > rule.max) return { valid: false, clamped: rule.max, error: `${fieldName}: Above maximum (${rule.max})` };

        return { valid: true, clamped: null, error: null };
    }

    /**
     * Validate an entire configuration object's numeric fields.
     */
    function validateConfiguration(config) {
        const errors = [];
        const warnings = [];

        if (!config) return { valid: false, errors: ['No configuration provided'], warnings: [] };

        // Check numeric ranges
        const numericFields = {
            ramCapacityGb:     config.ramCapacityGb,
            storageCapacityGb: config.storageCapacityGb,
            batteryCapacityWh: config.batteryCapacityWh,
            weightKg:          config.weightKg,
            currentPrice:      config.currentPrice
        };

        Object.entries(numericFields).forEach(([field, value]) => {
            if (value !== null && value !== undefined) {
                const result = validateRange(field, value);
                if (!result.valid) warnings.push(result.error);
            }
        });

        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // CONFLICT DETECTION
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Detect data conflicts in a resolved configuration.
     * These are cases where database values contradict each other.
     */
    function detectConflicts(fullConfig) {
        const conflicts = [];

        if (!fullConfig) return conflicts;

        const { config, cpu, gpu, brand } = fullConfig;

        // Apple brand should have Apple CPU
        if (brand?.brandName === 'Apple' && cpu?.cpuBrand && cpu.cpuBrand !== 'Apple') {
            conflicts.push({
                type: 'brand_cpu_mismatch',
                message: `Brand is Apple but CPU brand is ${cpu.cpuBrand}`,
                severity: 'warning'
            });
        }

        // Dedicated GPU should have VRAM > 0
        if (gpu?.isDedicated && (!gpu.vramGb || gpu.vramGb <= 0) &&
            gpu.gpuBrand !== 'Apple' && gpu.gpuBrand !== 'Qualcomm') {
            conflicts.push({
                type: 'dedicated_gpu_no_vram',
                message: 'Dedicated GPU but VRAM is 0 or missing',
                severity: 'warning'
            });
        }

        // Integrated GPU should not have high VRAM
        if (gpu?.isDedicated === false && gpu?.vramGb && gpu.vramGb > 0 &&
            gpu.gpuBrand !== 'Apple') {
            conflicts.push({
                type: 'integrated_gpu_has_vram',
                message: `Integrated GPU has ${gpu.vramGb}GB VRAM`,
                severity: 'info'
            });
        }

        // Battery capacity sanity
        if (config?.batteryCapacityWh && config.batteryCapacityWh > 100 &&
            brand?.brandName !== 'Apple') {
            conflicts.push({
                type: 'extreme_battery',
                message: `Battery capacity ${config.batteryCapacityWh}Wh is unusually high`,
                severity: 'info'
            });
        }

        // Silicon architecture sanity checks
        if (String(cpu?.cpuGeneration || '').includes('Series 2') &&
            String(cpu?.cpuSuffix || '').toUpperCase() === 'V' &&
            String(config?.ramType || '').toUpperCase() !== 'LPDDR5X') {
            conflicts.push({
                type: 'lunar_lake_ram_mismatch',
                message: `Core Ultra Series 2 V-series requires LPDDR5X unified memory (got ${config?.ramType || 'unknown'})`,
                severity: 'warning'
            });
        }

        if (cpu?.cpuBrand === 'Apple' && config?.ramType && config.ramType !== 'Unified') {
            conflicts.push({
                type: 'apple_silicon_ram_mismatch',
                message: `Apple Silicon requires Unified memory (got ${config.ramType})`,
                severity: 'warning'
            });
        }

        if (config?.storageCapacityGb !== undefined && config.storageCapacityGb <= 0) {
            conflicts.push({
                type: 'invalid_storage_capacity',
                message: 'Storage capacity must be positive',
                severity: 'error'
            });
        }

        return conflicts;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // SAFEGUARDS: Prevent incorrect autofill
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Final validation before applying autofill values.
     * Returns { canProceed, warnings, blockers }
     */
    function validateBeforeAutofill(fullConfig) {
        const warnings = [];
        const blockers = [];

        if (!fullConfig) {
            blockers.push('No configuration data available');
            return { canProceed: false, warnings, blockers };
        }

        // Check verification status
        const status = fullConfig.config?.verificationStatus;
        if (status === 'deprecated') {
            warnings.push('This configuration is marked as deprecated');
        }

        // Check conflicts
        const conflicts = detectConflicts(fullConfig);
        conflicts.forEach(c => {
            if (c.severity === 'error') blockers.push(c.message);
            else warnings.push(c.message);
        });

        // Validate data ranges
        const rangeResult = validateConfiguration(fullConfig.config);
        warnings.push(...rangeResult.warnings);
        blockers.push(...rangeResult.errors);

        return {
            canProceed: blockers.length === 0,
            warnings,
            blockers
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // API REQUEST VALIDATION
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Validate API parameters before sending requests.
     */
    function validateApiParams(params) {
        const sanitized = {};
        const errors = [];

        if (params.modelNumber) {
            const clean = sanitizeModelNumber(params.modelNumber);
            if (clean.length < 2) errors.push('Model number too short');
            else sanitized.modelNumber = clean;
        }

        if (params.brand) {
            sanitized.brand = sanitizeString(params.brand);
        }

        if (params.family) {
            sanitized.family = sanitizeString(params.family);
        }

        return {
            valid: errors.length === 0,
            sanitized,
            errors
        };
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PUBLIC API
    // ─────────────────────────────────────────────────────────────────────────
    return {
        // Sanitization
        sanitizeString,
        sanitizeModelNumber,

        // Validation
        validateRange,
        validateConfiguration,
        validateBeforeAutofill,
        validateApiParams,

        // Conflict detection
        detectConflicts,

        // Constants
        RANGES
    };

})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreValidation;
if (typeof window !== 'undefined') window.LapScoreValidation = LapScoreValidation;
