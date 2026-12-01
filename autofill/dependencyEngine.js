/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Dynamic Dependency Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Manages cascading field dependencies in the LapScore form.
 *
 * When Model Number is selected → CPU Brand must be set first → then CPU Family
 * can be populated → then CPU Generation, etc.
 *
 * GPU has Apple/Qualcomm/Standard branches.
 * This engine triggers existing visibility rules rather than bypassing them.
 *
 * ZERO laptop data. Logic only.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreDependencyEngine = (function () {
    'use strict';

    // ─────────────────────────────────────────────────────────────────────────
    // DEPENDENCY CHAINS
    // Each chain defines the order of field population for a dependency path.
    // ─────────────────────────────────────────────────────────────────────────

    const CHAINS = {
        /**
         * Context chain: Brand → Family → Model Number
         */
        context: [
            { key: 'brand',         delay: 0   },
            { key: 'laptopFamily',  delay: 100 },
            { key: 'modelNumber',   delay: 100 }
        ],

        /**
         * CPU chain: Brand → Family → Generation → Suffix
         */
        cpu: [
            { key: 'cpuBrand',      delay: 0   },
            { key: 'cpuFamily',     delay: 100 },
            { key: 'cpuGeneration', delay: 100 },
            { key: 'cpuSuffix',     delay: 0   }
        ],

        /**
         * GPU chain (standard): Dedicated → Brand → Family → Model → VRAM → TGP
         */
        gpuStandard: [
            { key: 'gpuDedicated',  delay: 0   },
            { key: 'gpuBrand',      delay: 100 },
            { key: 'gpuFamily',     delay: 100 },
            { key: 'gpuName',       delay: 100 },
            { key: 'vram',          delay: 50  },
            { key: 'vramType',      delay: 0   },
            { key: 'gpuTgp',        delay: 50  }
        ],

        /**
         * GPU chain (Apple): Dedicated → Brand → Family → Cores → Unified Mem
         */
        gpuApple: [
            { key: 'gpuDedicated',    delay: 0   },
            { key: 'gpuBrand',        delay: 100 },
            { key: 'gpuFamily',       delay: 100 },
            { key: 'appleGpuCores',   delay: 100 },
            { key: 'appleUnifiedMem', delay: 50  }
        ],

        /**
         * GPU chain (Qualcomm): Dedicated → Brand → Family → (shared VRAM)
         */
        gpuQualcomm: [
            { key: 'gpuDedicated',  delay: 0   },
            { key: 'gpuBrand',      delay: 100 },
            { key: 'gpuFamily',     delay: 100 }
        ],

        /**
         * Independent fields (no cascade dependencies)
         */
        memoryStorage: [
            { key: 'ramCapacity',     delay: 0 },
            { key: 'storageCapacity', delay: 0 },
            { key: 'ramType',         delay: 0 },
            { key: 'storageType',     delay: 0 }
        ],

        displayBatteryBuild: [
            { key: 'resolution',       delay: 0 },
            { key: 'panelType',        delay: 0 },
            { key: 'refreshRate',      delay: 0 },
            { key: 'batteryCapacity',  delay: 0 },
            { key: 'material',         delay: 0 },
            { key: 'weight',           delay: 0 }
        ],

        pro: [
            { key: 'totalCores', delay: 0 },
            { key: 'tdp',        delay: 0 }
        ]
    };

    // ─────────────────────────────────────────────────────────────────────────
    // CHAIN SELECTION LOGIC
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Determine which GPU chain to use based on the configuration.
     */
    function selectGpuChain(fullConfig) {
        const cpuBrand = fullConfig?.cpu?.cpuBrand;
        const gpuBrand = fullConfig?.gpu?.gpuBrand;

        if (cpuBrand === 'Apple' || gpuBrand === 'Apple') {
            return 'gpuApple';
        }
        if (cpuBrand === 'Qualcomm' || gpuBrand === 'Qualcomm') {
            return 'gpuQualcomm';
        }
        return 'gpuStandard';
    }

    /**
     * Get the full ordered execution plan for a given configuration.
     * Returns an array of { key, delay, chain } objects.
     *
     * @param {Object} fullConfig — resolved configuration from API
     * @param {boolean} proMode — whether Pro Mode is active
     * @returns {Array<{key: string, delay: number, chain: string}>}
     */
    function buildExecutionPlan(fullConfig, proMode = false) {
        const gpuChainName = selectGpuChain(fullConfig);
        const plan = [];
        let cumulativeDelay = 0;

        // 1. Context
        for (const step of CHAINS.context) {
            plan.push({ ...step, absoluteDelay: cumulativeDelay + step.delay, chain: 'context' });
            cumulativeDelay += step.delay;
        }

        // 2. CPU
        for (const step of CHAINS.cpu) {
            plan.push({ ...step, absoluteDelay: cumulativeDelay + step.delay, chain: 'cpu' });
            cumulativeDelay += step.delay;
        }

        // 3. GPU (selected chain)
        const gpuChain = CHAINS[gpuChainName];
        for (const step of gpuChain) {
            plan.push({ ...step, absoluteDelay: cumulativeDelay + step.delay, chain: gpuChainName });
            cumulativeDelay += step.delay;
        }

        // 4. Memory & Storage (independent — can run at reduced delay)
        for (const step of CHAINS.memoryStorage) {
            plan.push({ ...step, absoluteDelay: cumulativeDelay, chain: 'memoryStorage' });
        }

        // 5. Display, Battery & Build (independent)
        for (const step of CHAINS.displayBatteryBuild) {
            plan.push({ ...step, absoluteDelay: cumulativeDelay, chain: 'displayBatteryBuild' });
        }

        // 6. Pro fields
        if (proMode) {
            for (const step of CHAINS.pro) {
                plan.push({ ...step, absoluteDelay: cumulativeDelay, chain: 'pro' });
            }
        }

        // 7. Price (last — standalone)
        plan.push({ key: 'laptopPrice', absoluteDelay: cumulativeDelay + 100, chain: 'price' });

        return plan;
    }

    /**
     * Determine if a field should be skipped based on the current configuration.
     *
     * This replicates the existing form's visibility logic:
     * - appleGpuCores / appleUnifiedMem: only for Apple GPUs
     * - vramType / gpuTgp: only for dedicated GPUs
     * - weight / totalCores / tdp: only in Pro mode
     */
    function shouldSkipField(key, fullConfig, proMode) {
        const mapping = LapScoreMappingEngine?.getMapping?.(key);
        if (!mapping) return true;

        // Pro field check
        if (mapping.proField && !proMode) return true;

        // Custom skip function from mapping
        if (typeof mapping.skipWhen === 'function' && mapping.skipWhen(fullConfig)) return true;

        return false;
    }

    /**
     * Check if setting this field should trigger existing cascade events.
     * Returns true if the field's change event should be dispatched.
     */
    function shouldTriggerCascade(key) {
        const cascadeFields = ['brand', 'laptopFamily', 'cpuBrand', 'cpuFamily',
                               'gpuDedicated', 'gpuBrand', 'gpuFamily', 'gpuName'];
        return cascadeFields.includes(key);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PUBLIC API
    // ─────────────────────────────────────────────────────────────────────────
    return {
        CHAINS,
        selectGpuChain,
        buildExecutionPlan,
        shouldSkipField,
        shouldTriggerCascade
    };

})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreDependencyEngine;
if (typeof window !== 'undefined') window.LapScoreDependencyEngine = LapScoreDependencyEngine;
