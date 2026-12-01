/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Central Mapping Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Centralized mapping configuration that maps database fields → HTML form fields.
 * This is the SINGLE SOURCE OF TRUTH for all autofill field assignments.
 *
 * Architecture:
 *   DATABASE FIELD → FIELD MAPPING → HTML INPUT ID → VALUE NORMALIZATION → FORM
 *
 * NEVER hard-code individual field assignments in event handlers.
 * All mappings are defined here and consumed by the form population engine.
 *
 * Uses existing HTML field IDs from the current LapScore form.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const LapScoreMappingEngine = (function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. AUTOFILL FIELD MAP — The Central Configuration
    // ═══════════════════════════════════════════════════════════════════════════
    //
    // Each entry:
    //   key:           Logical field name
    //   dbPath:        Dot-notation path to value in resolved config object
    //   formId:        HTML element ID in existing LapScore form
    //   fieldType:     'select' | 'input' | 'hidden' | 'slider'
    //   transform:     How to convert DB value → form value
    //   section:       Which form section this belongs to
    //   required:      Whether this is a required LapScore field
    //   proField:      If true, only populated in Advanced/Pro mode
    //   dependsOn:     Array of field keys that must be set BEFORE this one
    //   cascadeTrigger: If true, setting this value triggers downstream cascades
    //   valueMap:      Static map for value transformation
    //   formatTemplate:Template for 'format' transform
    //   delayMs:       Extra delay before setting (for cascade timing)
    //   skipWhen:      Function returning true to skip this field
    //
    const autofillFieldMap = {

        // ── Section 1: Context & Budget ──────────────────────────────────────
        brand: {
            dbPath:           'brand.brandName',
            formId:           'brand',
            fieldType:        'select',
            transform:        'direct',
            section:          'Context & Budget',
            required:         false,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   true,
            delayMs:          0
        },
        laptopFamily: {
            dbPath:           'family.familyName',
            formId:           'laptopFamily',
            fieldType:        'select',
            transform:        'direct',
            section:          'Context & Budget',
            required:         false,
            proField:         false,
            dependsOn:        ['brand'],
            cascadeTrigger:   true,
            delayMs:          80
        },
        modelNumber: {
            dbPath:           'model.modelNumber',
            formId:           'modalNumber',
            fieldType:        'select',
            transform:        'direct',
            section:          'Context & Budget',
            required:         false,
            proField:         false,
            dependsOn:        ['laptopFamily'],
            cascadeTrigger:   true,
            delayMs:          80
        },
        laptopPrice: {
            dbPath:           'config.currentPrice || config.launchPrice',
            formId:           'laptopPriceHidden',
            fieldType:        'hidden',
            transform:        'price',
            section:          'Context & Budget',
            required:         false,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },

        // ── Section 2: Processor (CPU) ───────────────────────────────────────
        cpuBrand: {
            dbPath:           'cpu.cpuBrand',
            formId:           'cpuBrand',
            fieldType:        'select',
            transform:        'direct',
            section:          'Processor (CPU)',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   true,
            delayMs:          0
        },
        cpuFamily: {
            dbPath:           'cpu.cpuFamily',
            formId:           'cpuFamily',
            fieldType:        'select',
            transform:        'cpuFamily',
            section:          'Processor (CPU)',
            required:         true,
            proField:         false,
            dependsOn:        ['cpuBrand'],
            cascadeTrigger:   true,
            delayMs:          80
        },
        cpuGeneration: {
            dbPath:           'cpu.cpuGeneration',
            formId:           'cpuGeneration',
            fieldType:        'select',
            transform:        'cpuGeneration',
            section:          'Processor (CPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['cpuFamily'],
            cascadeTrigger:   false,
            delayMs:          80
        },
        cpuSuffix: {
            dbPath:           'cpu.cpuSuffix',
            formId:           'cpuSuffix',
            fieldType:        'select',
            transform:        'cpuSuffix',
            section:          'Processor (CPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['cpuBrand'],
            cascadeTrigger:   false,
            delayMs:          0
        },
        totalCores: {
            dbPath:           'cpu.totalCores',
            formId:           'totalCores',
            fieldType:        'input',
            transform:        'direct',
            section:          'Processor (CPU)',
            required:         false,
            proField:         true,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        tdp: {
            dbPath:           'cpu.tdpWatts',
            formId:           'tdp',
            fieldType:        'input',
            transform:        'direct',
            section:          'Processor (CPU)',
            required:         false,
            proField:         true,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },

        // ── Section 3: Graphics (GPU) ────────────────────────────────────────
        gpuDedicated: {
            dbPath:           'gpu.isDedicated',
            formId:           'gpuDedicated',
            fieldType:        'select',
            transform:        'map',
            section:          'Graphics (GPU)',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   true,
            delayMs:          0,
            valueMap:         { true: 'Yes', false: 'No (Integrated)', null: '' }
        },
        gpuBrand: {
            dbPath:           'gpu.gpuBrand',
            formId:           'gpuBrand',
            fieldType:        'select',
            transform:        'gpuBrand',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuDedicated'],
            cascadeTrigger:   true,
            delayMs:          80
        },
        gpuFamily: {
            dbPath:           'gpu.gpuFamily',
            formId:           'gpuFamily',
            fieldType:        'select',
            transform:        'gpuFamily',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuBrand'],
            cascadeTrigger:   true,
            delayMs:          80
        },
        gpuName: {
            dbPath:           'gpu.gpuModel',
            formId:           'gpuName',
            fieldType:        'select',
            transform:        'gpuName',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuFamily'],
            cascadeTrigger:   true,
            delayMs:          80,
            skipWhen:         (fullConfig) => fullConfig?.gpu?.gpuBrand === 'Apple'
        },
        vram: {
            dbPath:           'gpu.vramGb',
            formId:           'vram',
            fieldType:        'select',
            transform:        'gpuVram',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuDedicated'],
            cascadeTrigger:   false,
            delayMs:          0,
            skipWhen:         (fullConfig) => {
                const brand = fullConfig?.gpu?.gpuBrand;
                return brand === 'Apple' || brand === 'Qualcomm';
            }
        },
        vramType: {
            dbPath:           'gpu.vramType',
            formId:           'vramType',
            fieldType:        'select',
            transform:        'closestOrOther',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuDedicated'],
            cascadeTrigger:   false,
            delayMs:          0,
            skipWhen:         (fullConfig) => !fullConfig?.gpu?.isDedicated
        },
        gpuTgp: {
            dbPath:           'config.gpuTgpActual',
            formId:           'gpuTgp',
            fieldType:        'select',
            transform:        'closestOption',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         true,
            dependsOn:        ['gpuName'],
            cascadeTrigger:   false,
            delayMs:          80,
            skipWhen:         (fullConfig) => !fullConfig?.gpu?.isDedicated
        },
        appleGpuCores: {
            dbPath:           'gpu.appleGpuCores || gpu.gpuModel',
            formId:           'appleGpuCores',
            fieldType:        'select',
            transform:        'appleGpuCores',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuFamily'],
            cascadeTrigger:   false,
            delayMs:          80,
            skipWhen:         (fullConfig) => fullConfig?.gpu?.gpuBrand !== 'Apple'
        },
        appleUnifiedMem: {
            dbPath:           'config.appleUnifiedMemoryGb || config.ramCapacityGb || gpu.appleUnifiedMemoryGb',
            formId:           'appleUnifiedMem',
            fieldType:        'select',
            transform:        'appleUnifiedMem',
            section:          'Graphics (GPU)',
            required:         false,
            proField:         false,
            dependsOn:        ['gpuFamily'],
            cascadeTrigger:   false,
            delayMs:          80,
            skipWhen:         (fullConfig) => fullConfig?.gpu?.gpuBrand !== 'Apple'
        },

        // ── Section 4: Memory & Storage ──────────────────────────────────────
        ramCapacity: {
            dbPath:           'config.ramCapacityGb',
            formId:           'ramCapacity',
            fieldType:        'select',
            transform:        'closestOption',
            section:          'Memory & Storage',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        storageCapacity: {
            dbPath:           'config.storageCapacityGb',
            formId:           'storageCapacity',
            fieldType:        'select',
            transform:        'closestOption',
            section:          'Memory & Storage',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        ramType: {
            dbPath:           'config.ramType',
            formId:           'ramType',
            fieldType:        'select',
            transform:        'ramType',
            section:          'Memory & Storage',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        storageType: {
            dbPath:           'config.storageType',
            formId:           'storageType',
            fieldType:        'select',
            transform:        'storageType',
            section:          'Memory & Storage',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },

        // ── Section 5: Display, Battery & Build ──────────────────────────────
        resolution: {
            dbPath:           'display.resolutionLabel',
            formId:           'resolution',
            fieldType:        'select',
            transform:        'resolution',
            section:          'Display, Battery & Build',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        panelType: {
            dbPath:           'display.panelType',
            formId:           'panelType',
            fieldType:        'select',
            transform:        'panelType',
            section:          'Display, Battery & Build',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        refreshRate: {
            dbPath:           'display.refreshRateHz',
            formId:           'refreshRate',
            fieldType:        'select',
            transform:        'closestOption',
            section:          'Display, Battery & Build',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        batteryCapacity: {
            dbPath:           'config.batteryCapacityWh',
            formId:           'batteryCapacity',
            fieldType:        'select',
            transform:        'closestOption',
            section:          'Display, Battery & Build',
            required:         true,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        material: {
            dbPath:           'config.buildMaterial',
            formId:           'material',
            fieldType:        'select',
            transform:        'material',
            section:          'Display, Battery & Build',
            required:         false,
            proField:         false,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        },
        weight: {
            dbPath:           'config.weightKg',
            formId:           'weight',
            fieldType:        'input',
            transform:        'weight',
            section:          'Display, Battery & Build',
            required:         false,
            proField:         true,
            dependsOn:        [],
            cascadeTrigger:   false,
            delayMs:          0
        }
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEPENDENCY GRAPH (Topological sort for cascading fields)
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Build execution order respecting dependencies.
     * Returns field keys in the order they should be populated.
     */
    function getExecutionOrder(proMode = false) {
        const map = autofillFieldMap;
        const keys = Object.keys(map).filter(k => proMode || !map[k].proField);

        // Topological sort via Kahn's algorithm
        const inDegree = {};
        const adj = {};
        keys.forEach(k => { inDegree[k] = 0; adj[k] = []; });

        keys.forEach(k => {
            (map[k].dependsOn || []).forEach(dep => {
                if (keys.includes(dep)) {
                    adj[dep].push(k);
                    inDegree[k]++;
                }
            });
        });

        const queue = keys.filter(k => inDegree[k] === 0);
        const order = [];

        while (queue.length) {
            const node = queue.shift();
            order.push(node);
            for (const neighbor of adj[node]) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] === 0) queue.push(neighbor);
            }
        }

        // Append any remaining (circular dependency safety)
        keys.forEach(k => { if (!order.includes(k)) order.push(k); });

        return order;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. VALUE TRANSFORMERS
    // ═══════════════════════════════════════════════════════════════════════════

    function _matchSelectOption(formId, preferredValues, fallbackVal) {
        if (typeof document === 'undefined') return preferredValues[0] || fallbackVal || null;
        const el = document.getElementById(formId);
        if (!el || !el.options) return preferredValues[0] || fallbackVal || null;
        const opts = Array.from(el.options);
        for (const cand of preferredValues) {
            if (!cand) continue;
            const exact = opts.find(o => o.value === cand);
            if (exact) return exact.value;
            const ci = opts.find(o => o.value.toLowerCase() === cand.toLowerCase());
            if (ci) return ci.value;
            const txt = opts.find(o => o.textContent.toLowerCase().trim() === cand.toLowerCase());
            if (txt) return txt.value;
        }
        if (fallbackVal !== undefined) {
            const fb = opts.find(o => o.value === fallbackVal || o.value.toLowerCase() === String(fallbackVal).toLowerCase());
            if (fb) return fb.value;
        }
        return preferredValues[0] || fallbackVal || null;
    }

    const transformers = {
        /**
         * Direct pass-through — convert to string.
         */
        direct(value) {
            if (value === null || value === undefined) return null;
            return String(value);
        },

        /**
         * Match value against select options or fall back to 'Other' / 'Unknown'.
         */
        closestOrOther(value, mapping) {
            if (value === null || value === undefined) return null;
            return _matchSelectOption(mapping.formId, [String(value)], 'Other');
        },

        cpuFamily(value, mapping, fullConfig) {
            if (!value) return null;
            const s = String(value).trim();
            const gen = String(fullConfig?.cpu?.cpuGeneration || '');
            if (s === 'Intel Core m' || s === 'Intel Core m3') return 'Intel Core';
            if (s === 'AMD Athlon') return 'Athlon';
            if (/^(?:AMD\s+)?Ryzen\s+AI\s+(?:7|9)(?:\s+HX)?$/i.test(s)) {
                return gen.includes('400') ? 'Ryzen AI 400' : 'Ryzen AI 300';
            }
            if (/^(?:AMD\s+)?Ryzen\s+Z1(?:\s+Extreme)?$/i.test(s)) return 'Ryzen 7000';
            if (/^(?:AMD\s+)?Ryzen\s+\d+\s+Pro$/i.test(s)) return 'Ryzen PRO';
            const strippedAmd = s.replace(/^AMD\s+/i, '');
            return _matchSelectOption('cpuFamily', [s, strippedAmd], 'Other');
        },

        cpuGeneration(value, mapping, fullConfig) {
            if (value === null || value === undefined) return null;
            const s = String(value).trim();
            if (!s) return 'Other';
            const cpuFam = String(fullConfig?.cpu?.cpuFamily || '');
            const cpuBrand = String(fullConfig?.cpu?.cpuBrand || '');
            if (s === 'Intel Core Ultra (Series 1)') return 'Core Ultra Series 1';
            if (s === 'Intel Core Ultra (Series 2)') return 'Core Ultra Series 2';
            if (s === 'Intel Core Ultra (Series 3)') return 'Core Ultra Series 3';
            if (s === 'Zen 5') return cpuFam.includes('AI') ? 'Ryzen AI 300' : 'Ryzen 9000';
            if (s === 'Zen 4') return 'Ryzen 7000';
            if (s === 'Zen 3+') return 'Ryzen 6000';
            if (s === 'Zen 3') return 'Ryzen 5000';
            if (s === 'Zen 2') return 'Ryzen 4000';
            if (s === 'Gen 2' && cpuBrand === 'Qualcomm') {
                return cpuFam.includes('8cx') ? 'Snapdragon 8cx Gen 2' : 'Snapdragon 7c';
            }
            return _matchSelectOption('cpuGeneration', [s], 'Other');
        },

        cpuSuffix(value, mapping, fullConfig) {
            if (value === null || value === undefined) return null;
            const s = String(value).trim();
            if (!s) return 'No Suffix';
            if (s === 'NG7') return 'G7';
            if (s === 'NG4') return 'G4';
            if (s === 'Extreme' && fullConfig?.cpu?.cpuBrand === 'Qualcomm') return 'Elite Extreme';
            return _matchSelectOption('cpuSuffix', [s], 'Other');
        },

        gpuBrand(value) {
            if (!value) return null;
            const s = String(value).trim();
            if (s === 'ARM') return 'ARM / Other';
            return _matchSelectOption('gpuBrand', [s], 'ARM / Other');
        },

        gpuFamily(value, mapping, fullConfig) {
            if (!value) return null;
            const s = String(value).trim();
            const gBrand = fullConfig?.gpu?.gpuBrand || '';
            const gModel = (fullConfig?.gpu?.gpuModel || '').toLowerCase();
            const cpuFam = fullConfig?.cpu?.cpuFamily || '';
            const cpuGen = fullConfig?.cpu?.cpuGeneration || '';
            const cpuSuf = fullConfig?.cpu?.cpuSuffix || '';

            const cands = [s];
            if (gBrand === 'Apple' || s === 'Apple GPU') {
                if (cpuFam === 'A-Series') cands.unshift('A-Series GPU');
                else if (cpuFam) cands.unshift(`${cpuFam} GPU`);
                cands.push('Other');
            } else if (gBrand === 'ARM' || gBrand === 'MediaTek' || s.includes('Mali')) {
                if (gModel.includes('immortalis')) cands.unshift('Immortalis GPU');
                cands.unshift('Mali GPU');
            } else if (gBrand === 'Qualcomm' || s.includes('Adreno')) {
                if (cpuFam.includes('X2') || gModel.includes('x2')) cands.unshift('Adreno X2-class GPU');
                else if (gModel.includes('618') || cpuFam.includes('7c') || cpuFam.includes('8cx')) cands.unshift('Adreno GPU');
                else if (cpuFam.includes('X')) cands.unshift('Adreno X1-85');
                else cands.unshift('Adreno GPU');
            } else if (gBrand === 'NVIDIA') {
                if (s === 'NVIDIA RTX Professional') cands.unshift('RTX PRO');
                else if (s === 'GeForce MX') cands.unshift('MX Series');
                else if (s.includes('GTX')) cands.unshift('GeForce GTX');
            } else if (gBrand === 'AMD') {
                // Check Radeon Pro and integrated RDNA iGPUs before discrete RX 5000M/6000M/7000M
                if (s.includes('Pro') || gModel.includes('radeon pro')) cands.unshift('Radeon Pro');
                else if (/\b(610m|660m|680m|740m|760m|780m|860m|880m|890m|8060s)\b/i.test(gModel)) cands.unshift('Radeon RX 7000/Integrated');
                else if (/\brx\s*7\d{2,3}s\b/i.test(gModel)) cands.unshift('Radeon RX 7000S');
                else if (/\brx\s*7\d{2,3}m\b/i.test(gModel)) cands.unshift('Radeon RX 7000M');
                else if (/\brx\s*6\d{2,3}m\b/i.test(gModel)) cands.unshift('Radeon RX 6000M');
                else if (/\brx\s*5\d{2,3}m\b/i.test(gModel)) cands.unshift('Radeon RX 5000M');
                else if (/\brx\s*5\d{2}x?\b/i.test(gModel)) cands.unshift('Radeon RX 500 Series');
                else cands.unshift('Radeon Graphics', 'Radeon RX 7000/Integrated');
            } else if (gBrand === 'Intel') {
                if (gModel.includes('b390')) cands.unshift('Intel Arc B390', 'Intel Arc B-Series');
                else if (gModel.includes('b370')) cands.unshift('Intel Arc B370', 'Intel Arc B-Series');
                else if (gModel.includes('140v')) cands.unshift('Intel Arc 140V');
                else if (gModel.includes('130v')) cands.unshift('Intel Arc 130V');
                else if (gModel.includes('140t')) cands.unshift('Intel Arc 140T');
                else if (gModel.includes('130t')) cands.unshift('Intel Arc 130T');
                else if (gModel.includes('arc graphics') || s === 'Intel Arc') {
                    if (fullConfig?.gpu?.isDedicated) {
                        cands.unshift('Intel Arc A-Series', 'Intel Arc B-Series');
                    } else if (cpuGen.includes('2') && cpuSuf === 'V') {
                        cands.unshift('Intel Arc 140V');
                    } else if (cpuGen.includes('2') || cpuGen.includes('3')) {
                        cands.unshift('Intel Arc 140T');
                    } else {
                        cands.unshift('Intel Arc 130T');
                    }
                } else if (gModel.includes('iris plus')) cands.unshift('Intel Iris Plus');
                else if (s === 'Intel Iris Xe') cands.unshift('Intel Iris Xe');
                else if (s === 'Intel Iris' || s === 'Intel Iris Plus') cands.unshift('Intel Iris Plus');
                else if (s === 'Intel UHD' || s === 'Intel HD') cands.unshift('Intel UHD Graphics');
            }
            return _matchSelectOption('gpuFamily', cands, 'Other');
        },

        gpuName(value, mapping, fullConfig) {
            if (!value) return null;
            const s = String(value).trim();
            const l = s.toLowerCase();
            const gBrand = fullConfig?.gpu?.gpuBrand || '';
            const cpuGen = String(fullConfig?.cpu?.cpuGeneration || '');
            const cpuSuf = String(fullConfig?.cpu?.cpuSuffix || '');
            const cands = [s];

            if (gBrand === 'Intel') {
                if (l.includes('140v')) cands.push('Arc 140V');
                else if (l.includes('130v')) cands.push('Arc 130V');
                else if (l.includes('140t')) cands.push('Arc 140T');
                else if (l.includes('130t')) cands.push('Arc 130T');
                else if (l === 'arc graphics') {
                    if (cpuGen.includes('2') && cpuSuf === 'V') cands.push('Arc 140V');
                    else if (cpuGen.includes('2') || cpuGen.includes('3')) cands.push('Arc 140T');
                    else cands.push('Arc 130T');
                }
                else if (l.includes('b390')) cands.push('B390', 'Arc B390');
                else if (l.includes('b370')) cands.push('B370', 'Arc B370');
                else if (l.includes('iris xe')) cands.push('Iris Xe (96 EU)', 'Iris Xe (80 EU)');
                else if (l.includes('iris plus') && l.includes('655')) cands.push('Iris Plus 655');
                else if (l.includes('iris plus') || l.includes('iris graphics')) cands.push('Iris Plus 640', 'Iris Plus 655');
                else if (l.includes('uhd') || l.includes('hd graphics')) cands.push('UHD 770', 'UHD 730', 'UHD 630', 'UHD 620', 'UHD 610');
            } else if (gBrand === 'AMD') {
                if (l.startsWith('rx ')) cands.unshift('Radeon ' + s);
                if (l.includes('vega')) cands.push('Radeon Graphics (Vega)');
                else if (l.includes('890m') || l.includes('880m')) cands.push('Radeon 890M', 'Radeon Graphics (RDNA 3.5)');
                else if (l.includes('860m') || l.includes('760m') || l.includes('740m')) cands.push('Radeon 760M');
                else if (l.includes('780m') || l.includes('680m')) cands.push('Radeon 780M', 'Radeon Graphics (RDNA 3)');
                else if (l.includes('660m') || l.includes('610m')) cands.push('Radeon 660M', 'Radeon Graphics (RDNA 3)');
                else if (l === 'radeon graphics') cands.push('Radeon Graphics (Vega)', 'Radeon Graphics (RDNA 3)');
            } else if (gBrand === 'NVIDIA') {
                if (l.includes('max-q') || l.includes('super mq')) {
                    cands.push(s.replace(/\s+(?:Super\s+MQ|Max-Q)$/i, '').trim());
                }
                if (l === 'rtx a4500') cands.push('RTX A5000', 'RTX A4000');
            } else if (gBrand === 'Qualcomm') {
                if (l.includes('x2')) cands.push('Adreno X2');
                else if (l.includes('618') || l.includes('680')) cands.push('Adreno 680', 'Auto Detect');
                else cands.push('Adreno X1-85', 'Adreno X2', 'Adreno 690', 'Auto Detect');
            }
            return _matchSelectOption('gpuName', cands, 'Other');
        },

        appleGpuCores(value) {
            if (value === null || value === undefined) return null;
            const s = String(value).trim();
            const cands = [s.includes('-core') ? s : `${s}-core GPU`];
            const el = typeof document !== 'undefined' ? document.getElementById('appleGpuCores') : null;
            if (el && el.options && el.options.length > 0) {
                const matched = _matchSelectOption('appleGpuCores', cands);
                if (Array.from(el.options).some(o => o.value === matched)) return matched;
                const targetNum = parseInt(s, 10);
                if (!isNaN(targetNum)) {
                    let bestOpt = null;
                    let bestDiff = Infinity;
                    for (const opt of el.options) {
                        const n = parseInt(opt.value, 10);
                        if (!isNaN(n) && Math.abs(n - targetNum) < bestDiff) {
                            bestDiff = Math.abs(n - targetNum);
                            bestOpt = opt.value;
                        }
                    }
                    if (bestOpt) return bestOpt;
                }
                const autoOpt = Array.from(el.options).find(o => o.value === 'Auto / Detected');
                if (autoOpt) return autoOpt.value;
            }
            return cands[0];
        },

        appleUnifiedMem(value) {
            if (value === null || value === undefined) return null;
            const s = String(parseInt(value) || value);
            return _matchSelectOption('appleUnifiedMem', [s], 'Other');
        },

        ramType(value) {
            if (!value) return null;
            const s = String(value).trim();
            const u = s.toUpperCase();
            if (u === 'LPDDR3' || u === 'DDR3') return 'DDR3';
            if (u === 'LPDDR4' || u === 'LPDDR4X') return 'LPDDR4X';
            return _matchSelectOption('ramType', [s], 'DDR4');
        },

        storageType(value) {
            if (!value) return null;
            const s = String(value).trim();
            return _matchSelectOption('storageType', [s], 'Gen 3 NVMe');
        },

        resolution(value, mapping, fullConfig) {
            if (!value) return null;
            const s = String(value).trim();
            const l = s.toLowerCase();
            if (l.includes('liquid retina xdr')) return 'Liquid Retina XDR (Apple)';
            if (l.includes('liquid retina') || (fullConfig?.brand?.brandName === 'Apple' && l.includes('retina'))) {
                return 'Liquid Retina (Apple)';
            }
            if (l.includes('4k') || l.includes('uhd') || l.includes('3840')) return '4K';
            if (l.includes('3.2k') || l.includes('3k') || l.includes('2.8k') || l.includes('2880') || l.includes('3072') || l.includes('3200')) return '3K';
            if (l.includes('wqhd') || l.includes('qhd') || l.includes('2k') || l.includes('2.5k') || l.includes('wqxga') || l.includes('2560')) return 'QHD (2K)';
            if (l.includes('wuxga') || l.includes('1920×1200') || l.includes('1920x1200') || l.includes('1200')) return 'WUXGA (1200p)';
            if (l.includes('fhd') || l.includes('1080')) return 'FHD (1080p)';
            if (l.includes('hd') || l.includes('720') || l.includes('768') || l.includes('900')) return 'HD (720p)';
            return _matchSelectOption('resolution', [s], 'FHD (1080p)');
        },

        panelType(value) {
            if (!value) return null;
            const s = String(value).trim();
            const l = s.toLowerCase();
            if (l.includes('mini')) return 'Mini LED';
            if (l.includes('oled')) return 'OLED';
            if (l === 'tn' || l === 'va' || l === 'tn/va') return 'TN/VA';
            return _matchSelectOption('panelType', [s], 'IPS');
        },

        material(value) {
            if (!value) return null;
            const s = String(value).trim();
            const l = s.toLowerCase();
            if (l.includes('carbon')) return 'Carbon Fiber';
            if (l.includes('magnesium')) return 'Magnesium';
            if (l.includes('aluminum') || l.includes('aluminium')) return 'Aluminum';
            if (l.includes('mixed')) return 'Mixed';
            if (l.includes('plastic')) return 'Plastic';
            return _matchSelectOption('material', [s], 'Mixed');
        },

        weight(value) {
            const num = parseFloat(value);
            if (isNaN(num) || num <= 0) return null;
            return num.toFixed(2);
        },

        /**
         * Map value using a static valueMap object.
         */
        map(value, mapping) {
            if (value === null || value === undefined) {
                return mapping.valueMap?.['null'] ?? mapping.valueMap?.[null] ?? null;
            }
            const key = String(value);
            if (mapping.valueMap && mapping.valueMap.hasOwnProperty(key)) {
                return mapping.valueMap[key];
            }
            // Boolean handling
            if (value === true && mapping.valueMap?.true) return mapping.valueMap.true;
            if (value === false && mapping.valueMap?.false) return mapping.valueMap.false;
            return String(value);
        },

        /**
         * Format using a template string.
         * {value} is replaced with the actual value.
         */
        format(value, mapping) {
            if (value === null || value === undefined) return null;
            if (!mapping.formatTemplate) return String(value);
            return mapping.formatTemplate.replace('{value}', value);
        },

        /**
         * Find the closest numeric option in a select element.
         */
        closestOption(value, mapping) {
            if (value === null || value === undefined) return null;
            const el = typeof document !== 'undefined' ? document.getElementById(mapping.formId) : null;
            if (!el) return String(value);

            const target = parseFloat(value);
            if (isNaN(target)) return String(value);

            let best = null;
            let bestDiff = Infinity;

            for (const opt of el.options) {
                const num = parseFloat(opt.value);
                if (isNaN(num)) continue;
                const diff = Math.abs(num - target);
                if (diff < bestDiff) {
                    bestDiff = diff;
                    best = opt.value;
                }
            }
            return best || String(value);
        },

        /**
         * GPU VRAM — handles Shared / Unified / numeric values.
         */
        gpuVram(value, mapping, fullConfig) {
            if (value === null || value === undefined || value === 0) {
                const gpuBrand = fullConfig?.gpu?.gpuBrand;
                if (gpuBrand === 'Apple') return 'Unified';
                return 'Shared';
            }
            return _matchSelectOption('vram', [String(value)], 'Unknown');
        },

        /**
         * Price — updates slider + hidden field + display.
         */
        price(value) {
            if (value === null || value === undefined || value <= 0) return null;
            return String(Math.round(value));
        }
    };

    /**
     * Transform a raw database value using the mapping's transform rule.
     */
    function transformValue(rawValue, mappingKey, fullConfig) {
        const mapping = autofillFieldMap[mappingKey];
        if (!mapping) return null;

        const transformFn = transformers[mapping.transform];
        if (!transformFn) return transformers.direct(rawValue);

        return transformFn(rawValue, mapping, fullConfig);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. VALUE RESOLUTION
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Resolve a dot-notation path (with optional `||` fallbacks) from fullConfig.
     */
    function resolveDbPath(dbPath, fullConfig) {
        if (!dbPath || !fullConfig) return undefined;
        const paths = String(dbPath).split('||').map(s => s.trim());
        for (const p of paths) {
            const parts = p.split('.');
            let current = fullConfig;
            for (const part of parts) {
                if (current === null || current === undefined) { current = undefined; break; }
                current = current[part];
            }
            if (current !== null && current !== undefined && current !== '') return current;
        }
        return undefined;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 5. SPECIAL VALUE CLASSIFICATION
    // ═══════════════════════════════════════════════════════════════════════════

    const SPECIAL_VALUES = {
        NULL:            { skip: true,  display: null },
        UNKNOWN:         { skip: true,  display: 'Unknown' },
        NOT_AVAILABLE:   { skip: true,  display: 'N/A' },
        NOT_APPLICABLE:  { skip: true,  display: 'N/A' },
        SHARED:          { skip: false, display: 'Shared' },
        INTEGRATED:      { skip: false, display: 'Integrated' },
        UNIFIED:         { skip: false, display: 'Unified' },
        ZERO:            { skip: false, display: '0' }
    };

    /**
     * Determine if a value should be skipped (not filled into the form).
     */
    function shouldSkipValue(value) {
        if (value === null || value === undefined) return true;
        if (typeof value === 'string') {
            const upper = value.toUpperCase();
            const special = SPECIAL_VALUES[upper];
            if (special) return special.skip;
        }
        return false;
    }

    /**
     * Classify a value's source/state for UI badge display.
     */
    function classifyValue(value) {
        if (value === null || value === undefined) return 'missing';
        if (typeof value === 'string') {
            const upper = value.toUpperCase();
            if (upper === 'UNKNOWN') return 'unknown';
            if (upper === 'NOT_AVAILABLE' || upper === 'NOT_APPLICABLE') return 'not_applicable';
        }
        return 'available';
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. PUBLIC API
    // ═══════════════════════════════════════════════════════════════════════════

    return {
        // The central map
        autofillFieldMap,

        // Execution
        getExecutionOrder,
        resolveDbPath,
        transformValue,

        // Value handling
        shouldSkipValue,
        classifyValue,
        SPECIAL_VALUES,

        // Helpers
        getMapping(key) { return autofillFieldMap[key] || null; },
        getAllMappings()  { return { ...autofillFieldMap }; },
        getSectionFields(section) {
            return Object.entries(autofillFieldMap)
                .filter(([, m]) => m.section === section)
                .map(([key, m]) => ({ key, ...m }));
        },
        getProFields() {
            return Object.entries(autofillFieldMap)
                .filter(([, m]) => m.proField === true)
                .map(([key, m]) => ({ key, ...m }));
        },
        getCascadeFields() {
            return Object.entries(autofillFieldMap)
                .filter(([, m]) => m.cascadeTrigger === true)
                .map(([key, m]) => ({ key, ...m }));
        }
    };

})();

if (typeof module !== 'undefined' && module.exports) module.exports = LapScoreMappingEngine;
if (typeof window !== 'undefined') window.LapScoreMappingEngine = LapScoreMappingEngine;
