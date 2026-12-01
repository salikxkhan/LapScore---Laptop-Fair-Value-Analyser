/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ASUS Laptop Database — Part 4
 * Chromebook, E Series, X Series, VivoBook Classic, Other
 * + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 3
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ASUSDB_PART1;
    delete window._ASUSDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5D. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART4_MODELS = {

        // ── Chromebook (umbrella) ──
        'Chromebook': [
            ['CX1 CX1500',        'cn4500',    null,      'd15-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       42, 'Plastic', 1.80, 18990,  0],
            ['CX3 CX3400',        'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Plastic', 1.45, 34990,  0],
            ['CX5 CX5500',        'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 57, 'Aluminum', 1.73, 44990,  0],
            ['CX9 CX9400',        'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 63, 'Aluminum', 1.05, 89990,  0],
        ],

        // ── Chromebook Flip ──
        'Chromebook Flip': [
            ['CX3',                'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Mixed',   1.50, 36990,  0],
            ['CM3',                'mt8183',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 64,   'eMMC',       28, 'Mixed',   1.10, 24990,  0],
            ['CM5',                'mt8186',    null,      'd14-fhd-ips-60',    8,  'LPDDR4X', 128,  'eMMC',       42, 'Mixed',   1.32, 29990,  0],
        ],

        // ── Chromebook CX ──
        'Chromebook CX': [
            ['CX1',                'cn4020',    null,      'd11-hd-tn-60',      4,  'DDR4',    32,   'eMMC',       42, 'Plastic', 1.20, 15990,  0],
            ['CX3',                'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Plastic', 1.45, 34990,  0],
            ['CX5',                'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 57, 'Aluminum', 1.73, 44990,  0],
            ['CX9',                'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 63, 'Aluminum', 1.05, 89990,  0],
        ],

        // ── Chromebook Detachable ──
        'Chromebook Detachable': [
            ['CM3',                'mt8183',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 64,   'eMMC',       28, 'Plastic', 0.51, 22990,  0],
            ['CM5',                'mt8186',    null,      'd14-fhd-ips-60',    8,  'LPDDR4X', 128,  'eMMC',       42, 'Mixed',   0.75, 27990,  0],
        ],

        // ── E Series ──
        'E Series': [
            ['E410',               'cn4020',    null,      'd14-hd-tn-60',      4,  'DDR4',    128,  'eMMC',       38, 'Plastic', 1.30, 18990,  0],
            ['E510',               'cn5100',    null,      'd15-hd-tn-60',      4,  'DDR4',    128,  'eMMC',       42, 'Plastic', 1.70, 20990,  0],
            ['E410KA',             'cn4500',    null,      'd14-hd-tn-60',      4,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic', 1.30, 19990,  0],
            ['E510MA',             'pn6000',    null,      'd15-fhd-tn-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.70, 22990,  0],
        ],

        // ── X Series ──
        'X Series': [
            ['X415',               'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 29990,  0],
            ['X515',               'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 37, 'Plastic', 1.80, 36990,  0],
            ['X415EA',             'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 31990,  0],
            ['X515JA',             'ci3-1005g1',null,      'd15-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.80, 27990,  0],
        ],

        // ── VivoBook Classic ──
        'VivoBook Classic': [
            ['X415',               'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 29990,  0],
            ['X515',               'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 37, 'Plastic', 1.80, 36990,  0],
            ['X712',               'ci5-1135g7',null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic', 2.30, 42990,  0],
        ],

        // ── Other ──
        'Other': [],

        // ── Unknown / Not Sure ──
        'Unknown / Not Sure': [],
    };

    // Additional LPDDR3 is referenced in Part 2 for older models but doesn't need CPU additions

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PREV_MODELS, PART4_MODELS);

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-asus',
            brandId: 'brand-asus',
            brandName: 'ASUS',
            isActive: true,
            sortOrder: 4,
            createdAt: new Date().toISOString(),
        };

        const families = {};
        const models = {};
        const configurations = {};
        const cpus = {};
        const gpus = {};
        const displays = {};
        const modelLookup = [];

        let familyIdx = 0;
        let modelIdx = 0;
        let configIdx = 0;
        let cpuIdx = 0;
        let gpuIdx = 0;
        let displayIdx = 0;

        const cpuIdMap = {};
        const gpuIdMap = {};
        const displayIdMap = {};

        function resolveCpu(cpuKey) {
            if (cpuIdMap[cpuKey]) return cpuIdMap[cpuKey];
            const src = CPU[cpuKey];
            if (!src) throw new Error('Unknown CPU: ' + cpuKey);
            cpuIdx++;
            const id = 'asus-cpu-' + cpuIdx;
            cpuIdMap[cpuKey] = id;
            cpus[id] = {
                id: id,
                cpuId: id,
                cpuBrand: src.cpuBrand,
                cpuFamily: src.cpuFamily,
                cpuGeneration: src.cpuGeneration,
                cpuSuffix: src.cpuSuffix,
                totalCores: src.totalCores,
                totalThreads: src.totalThreads,
                tdpWatts: src.tdpWatts,
            };
            return id;
        }

        function resolveGpu(dgpuKey, cpuKey) {
            if (dgpuKey === null) {
                const intKey = '_int_' + cpuKey;
                if (gpuIdMap[intKey]) return gpuIdMap[intKey];
                const src = CPU[cpuKey];
                gpuIdx++;
                const id = 'asus-gpu-' + gpuIdx;
                gpuIdMap[intKey] = id;
                gpus[id] = {
                    id: id,
                    gpuId: id,
                    isDedicated: false,
                    gpuBrand: src.intGpuBrand,
                    gpuFamily: src.intGpuFamily,
                    gpuModel: src.intGpuModel,
                    vramGb: 0,
                    vramType: 'Shared',
                };
                return id;
            }
            if (gpuIdMap[dgpuKey]) return gpuIdMap[dgpuKey];
            const src = DGPU[dgpuKey];
            if (!src) throw new Error('Unknown GPU: ' + dgpuKey);
            gpuIdx++;
            const id = 'asus-gpu-' + gpuIdx;
            gpuIdMap[dgpuKey] = id;
            gpus[id] = {
                id: id,
                gpuId: id,
                isDedicated: true,
                gpuBrand: src.gpuBrand,
                gpuFamily: src.gpuFamily,
                gpuModel: src.gpuModel,
                vramGb: src.vramGb,
                vramType: src.vramType,
            };
            return id;
        }

        function resolveDisplay(dispKey) {
            if (displayIdMap[dispKey]) return displayIdMap[dispKey];
            const src = DISP[dispKey];
            if (!src) throw new Error('Unknown Display: ' + dispKey);
            displayIdx++;
            const id = 'asus-disp-' + displayIdx;
            displayIdMap[dispKey] = id;
            displays[id] = {
                id: id,
                displayId: id,
                sizeInches: src.sizeInches,
                resolutionLabel: src.resolutionLabel,
                panelType: src.panelType,
                refreshRateHz: src.refreshRateHz,
            };
            return id;
        }

        const familyNames = Object.keys(ALL_MODELS);
        familyNames.forEach(function (familyName) {
            var modelList = ALL_MODELS[familyName];
            if (!modelList || modelList.length === 0) return;

            familyIdx++;
            const familyId = 'asus-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-asus',
                familyName: familyName,
                category: category,
                isActive: true,
                sortOrder: familyIdx,
            };

            modelList.forEach(function (m) {
                var modelNumber = m[0];
                var cpuKey      = m[1];
                var dgpuKey     = m[2];
                var dispKey     = m[3];
                var ramGb       = m[4];
                var ramType     = m[5];
                var storageGb   = m[6];
                var storageType = m[7];
                var batteryWh   = m[8];
                var material    = m[9];
                var weightKg    = m[10];
                var price       = m[11];
                var gpuTgp      = m[12];

                modelIdx++;
                var modelId = 'asus-mod-' + modelIdx;

                configIdx++;
                var configId = 'asus-cfg-' + configIdx;

                var cpuId = resolveCpu(cpuKey);
                var gpuId = resolveGpu(dgpuKey, cpuKey);
                var displayId = resolveDisplay(dispKey);

                var hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-asus',
                    modelNumber: modelNumber,
                    displayName: 'ASUS ' + familyName + ' ' + modelNumber,
                    isActive: true,
                    sortOrder: modelIdx,
                };

                configurations[configId] = {
                    id: configId,
                    configurationId: configId,
                    modelId: modelId,
                    cpuId: cpuId,
                    gpuId: gpuId,
                    displayId: displayId,
                    ramCapacityGb: ramGb,
                    ramType: ramType,
                    storageCapacityGb: storageGb,
                    storageType: storageType,
                    batteryCapacityWh: batteryWh,
                    buildMaterial: material,
                    weightKg: weightKg,
                    currentPrice: price,
                    gpuTgpActual: gpuTgp,
                    verificationStatus: 'verified',
                    confidenceLevel: 90,
                    completenessPercentage: hasProData ? 100 : 85,
                    isActive: true,
                    createdAt: new Date().toISOString(),
                };

                var normalizedMN = modelNumber.toLowerCase().replace(/[\s\-_\/]/g, '');

                modelLookup.push({
                    normalizedValue: normalizedMN,
                    lookupValue: modelNumber,
                    displayLabel: modelNumber,
                    lookupType: 'model_number',
                    brandName: 'ASUS',
                    familyName: familyName,
                    familyId: familyId,
                    modelId: modelId,
                    configurationId: configId,
                });
            });
        });

        return {
            metadata: {
                version: '1.0.0',
                generatedAt: new Date().toISOString(),
                brandCount: 1,
                familyCount: Object.keys(families).length,
                modelCount: Object.keys(models).length,
                configurationCount: Object.keys(configurations).length,
                cpuCount: Object.keys(cpus).length,
                gpuCount: Object.keys(gpus).length,
                displayCount: Object.keys(displays).length,
                lookupCount: modelLookup.length,
            },
            brands: {
                data: [brand]
            },
            families: { data: Object.values(families) },
            models: { data: Object.values(models) },
            configurations: { data: Object.values(configurations) },
            cpus: { data: Object.values(cpus) },
            gpus: { data: Object.values(gpus) },
            displays: { data: Object.values(displays) },
            modelLookup: { data: modelLookup },
        };
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 8. BUILD AND EXPORT
    // ═══════════════════════════════════════════════════════════════════════════

    var db = buildDatabase();
    if (window.LapScoreSchema && window.LapScoreSchema.enrichDatabase) {
        db = window.LapScoreSchema.enrichDatabase(db);
    }

    // Merge into existing LapScoreDatabase
    if (window.LapScoreDatabase && window.LapScoreDatabase.brands) {
        window.LapScoreDatabase.brands.data = (window.LapScoreDatabase.brands.data || []).concat(db.brands.data);
        window.LapScoreDatabase.families.data = (window.LapScoreDatabase.families.data || []).concat(db.families.data);
        window.LapScoreDatabase.models.data = (window.LapScoreDatabase.models.data || []).concat(db.models.data);
        window.LapScoreDatabase.configurations.data = (window.LapScoreDatabase.configurations.data || []).concat(db.configurations.data);
        window.LapScoreDatabase.cpus.data = (window.LapScoreDatabase.cpus.data || []).concat(db.cpus.data);
        window.LapScoreDatabase.gpus.data = (window.LapScoreDatabase.gpus.data || []).concat(db.gpus.data);
        window.LapScoreDatabase.displays.data = (window.LapScoreDatabase.displays.data || []).concat(db.displays.data);
        window.LapScoreDatabase.modelLookup.data = (window.LapScoreDatabase.modelLookup.data || []).concat(db.modelLookup.data);
    } else {
        window.LapScoreDatabase = db;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 9. CONSOLE SUMMARY
    // ═══════════════════════════════════════════════════════════════════════════
    console.log(
        '%c[LapScore DB] ASUS Database Loaded',
        'color:#00539B;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

