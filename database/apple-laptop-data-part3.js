/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Apple MacBook Database — Part 3
 * MacBook Retina, MacBook Pro Retina, MacBook Air Retina, MacBook Neo,
 * Other MacBook, Unknown / Not Sure
 * + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 2
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._APPLEDB_PART1;
    delete window._APPLEDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5C. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART3_MODELS = {

        // ── MacBook Retina ──
        'MacBook Retina': [
            ['A1534',              'cm1-1200',   null,      'd12-retina-ips-60',       8,  'LPDDR3',  256,  'Gen 3 NVMe', 39.7, 'Aluminum', 0.92, 99900,  0],
        ],

        // ── MacBook Pro Retina ──
        'MacBook Pro Retina': [
            ['A1398',              'ci7-4770hq', null,      'd154-retina-ips-60',     16, 'DDR3',    256,  'Gen 3 NVMe', 95.0, 'Aluminum', 2.02, 179900, 0],
            ['A1425',              'ci5-3210m',  null,      'd13-retina-pro-ips-60',   8, 'DDR3',    128,  'Gen 3 NVMe', 74.4, 'Aluminum', 1.62, 129900, 0],
            ['A1502',              'ci7-5557u',  null,      'd13-retina-pro-ips-60',   8, 'LPDDR3',  256,  'Gen 3 NVMe', 74.9, 'Aluminum', 1.57, 119900, 0],
        ],

        // ── MacBook Air Retina ──
        'MacBook Air Retina': [
            ['A1932',              'ci5-8210y',  null,      'd13-retina-ips-60',       8,  'LPDDR3',  256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.25, 99900,  0],
            ['A2179',              'ci3-1000ng4',null,      'd13-retina-ips-60',       8,  'LPDDR4X', 256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.29, 92900,  0],
            ['A2337',              'm1-7gpu',    null,      'd13-retina-ips-60',       8,  'Unified', 256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.29, 92900,  0],
            ['A2681',              'm2-8gpu',    null,      'd136-liqretina-ips-60',   8,  'Unified', 256,  'Gen 4 NVMe', 52.6, 'Aluminum', 1.24, 114900, 0],
        ],

        // ── MacBook Air 12-inch (Not Applicable — no models, but keep for family completeness) ──
        'MacBook Air 12-inch': [],

        // ── MacBook Neo ──
        'MacBook Neo': [
            ['MacBook Neo',        'a18pro',     null,      'd13-neo-ips-60',          8,  'Unified', 256,  'Gen 4 NVMe', 36.5, 'Aluminum', 1.23, 69900,  0],
        ],

        // ── Other MacBook ──
        'Other MacBook': [],

        // ── Unknown / Not Sure ──
        'Unknown / Not Sure': [],
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PREV_MODELS, PART3_MODELS);

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-apple',
            brandId: 'brand-apple',
            brandName: 'Apple',
            isActive: true,
            sortOrder: 2,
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
            const id = 'apple-cpu-' + cpuIdx;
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
                const id = 'apple-gpu-' + gpuIdx;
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
            const id = 'apple-gpu-' + gpuIdx;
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
            const id = 'apple-disp-' + displayIdx;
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
            const familyId = 'apple-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-apple',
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
                var modelId = 'apple-mod-' + modelIdx;

                configIdx++;
                var configId = 'apple-cfg-' + configIdx;

                var cpuId = resolveCpu(cpuKey);
                var gpuId = resolveGpu(dgpuKey, cpuKey);
                var displayId = resolveDisplay(dispKey);

                var hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-apple',
                    modelNumber: modelNumber,
                    displayName: 'Apple ' + familyName + ' ' + modelNumber,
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
                    brandName: 'Apple',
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
        '%c[LapScore DB] Apple MacBook Database Loaded',
        'color:#A2AAAD;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

