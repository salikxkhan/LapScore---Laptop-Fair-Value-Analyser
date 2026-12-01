/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Model Number Normalization Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Converts raw user input (model numbers, SKUs, part numbers) into normalized
 * search keys for consistent database lookups.
 *
 * Handles: case, spaces, hyphens, slashes, parentheses, accents, unicode.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreNormalize = (function () {
    'use strict';

    /**
     * Full normalization pipeline.
     * Steps:
     *  1. Trim whitespace
     *  2. Lowercase
     *  3. Remove: spaces, hyphens, slashes, backslashes, parens, dots, commas, underscores, apostrophes
     *  4. Collapse remaining whitespace
     *  5. Final trim
     *
     * @param {string} input — raw model number
     * @returns {string} — normalized key for lookup
     *
     * Examples (conceptual — no real data):
     *   'GU605MV'                  → 'gu605mv'
     *   '14-fd0010TU'              → '14fd0010tu'
     *   'XPS 15 9530'              → 'xps159530'
     *   'ThinkPad X1 Carbon Gen 12' → 'thinkpadx1carbongen12'
     */
    function normalize(input) {
        if (!input || typeof input !== 'string') return '';
        let s = input.trim().toLowerCase();
        // Preserve '+' so model suffixes like 'AI+' keep distinct normalized keys matching DB & schema
        s = s.replace(/[\s\-\/\\().,'_:;!@#$%^&*=\[\]{}|~`]+/g, '');
        return s;
    }

    /**
     * Light normalization — preserves spaces but fixes case and trims.
     * Used for display-purpose comparisons.
     */
    function normalizeLight(input) {
        if (!input || typeof input !== 'string') return '';
        return input.trim().replace(/\s+/g, ' ').toLowerCase();
    }

    /**
     * Check if two raw model numbers match after normalization.
     */
    function isMatch(a, b) {
        return normalize(a) === normalize(b);
    }

    /**
     * Check if `query` is a prefix of `target` (after normalization).
     */
    function isPrefix(query, target) {
        const nq = normalize(query);
        const nt = normalize(target);
        return nt.startsWith(nq);
    }

    /**
     * Extract the alphanumeric "core" from a model number.
     * Strips all non-alphanumeric characters.
     */
    function extractCore(input) {
        if (!input) return '';
        return input.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    }

    return {
        normalize,
        normalizeLight,
        isMatch,
        isPrefix,
        extractCore
    };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreNormalize;
if (typeof window !== 'undefined') window.LapScoreNormalize = LapScoreNormalize;
