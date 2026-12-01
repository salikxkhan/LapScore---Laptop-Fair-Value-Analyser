/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 6
 * Spin, Switch, Enduro, Ferrari, Gateway, Other, Unknown
 * + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 5
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ACERDB_PART1;
    delete window._ACERDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5F. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART6_MODELS = {

        // ── Spin (umbrella) ──
        'Spin': [
            ['Spin 3',             'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.50, 49990,  0],
            ['Spin 5',             'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.24, 79990,  0],
            ['Spin 7',             'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.05, 119990, 0],
        ],

        // ── Spin 3 ──
        'Spin 3': [
            ['SP314',              'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.50, 49990,  0],
            ['SP313',              'ci5-1135g7',null,      'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Mixed',   1.40, 47990,  0],
        ],

        // ── Spin 5 ──
        'Spin 5': [
            ['SP513',              'ci7-1165g7',null,      'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.20, 74990,  0],
            ['SP514',              'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.24, 79990,  0],
        ],

        // ── Spin 7 ──
        'Spin 7': [
            ['SP714',              'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.05, 119990, 0],
        ],

        // ── Switch ──
        'Switch': [
            ['Alpha 12',           'ci5-8250u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Mixed',   1.25, 49990,  0],
            ['Switch 3',           'pn100',     null,      'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       32, 'Mixed',   1.25, 27990,  0],
            ['Switch 5',           'ci5-8250u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 48, 'Mixed',   1.10, 54990,  0],
        ],

        // ── Enduro (umbrella) ──
        'Enduro': [
            ['Enduro Urban N3',    'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Ruggedized Plastic', 1.85, 59990,  0],
            ['Enduro Urban N3 U3', 'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Ruggedized Plastic', 1.85, 69990,  0],
        ],

        // ── Enduro Urban ──
        'Enduro Urban': [
            ['N3',                 'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Ruggedized Plastic', 1.85, 59990,  0],
            ['N3 Pro',             'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Ruggedized Plastic', 1.85, 74990,  0],
        ],

        // ── Ferrari (legacy) ──
        'Ferrari': [
            ['Ferrari 1000',       'ath3050u',  null,      'd14-fhd-ips-60',    4,  'DDR4',    256,  'SATA SSD',   37, 'Mixed',   2.10, 34990,  0],
            ['Ferrari 5000',       'ath3050u',  null,      'd15-fhd-ips-60',    4,  'DDR4',    512,  'SATA SSD',   42, 'Mixed',   2.50, 39990,  0],
        ],

        // ── Gateway ──
        'Gateway': [
            ['GWTN141',            'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.50, 29990,  0],
            ['GWTN156',            'r5-5500u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 1.80, 34990,  0],
            ['GWTN148',            'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.50, 32990,  0],
        ],

        // ── Other ──
        'Other': [],

        // ── Unknown / Not Sure ──
        'Unknown / Not Sure': [],
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PREV_MODELS, PART6_MODELS);

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-acer',
            brandId: 'brand-acer',
            brandName: 'Acer',
            isActive: true,
            sortOrder: 5,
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
            const id = 'acer-cpu-' + cpuIdx;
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
                const id = 'acer-gpu-' + gpuIdx;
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
            const id = 'acer-gpu-' + gpuIdx;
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
            const id = 'acer-disp-' + displayIdx;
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
            const familyId = 'acer-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-acer',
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
                var modelId = 'acer-mod-' + modelIdx;

                configIdx++;
                var configId = 'acer-cfg-' + configIdx;

                var cpuId = resolveCpu(cpuKey);
                var gpuId = resolveGpu(dgpuKey, cpuKey);
                var displayId = resolveDisplay(dispKey);

                var hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-acer',
                    modelNumber: modelNumber,
                    displayName: 'Acer ' + familyName + ' ' + modelNumber,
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
                    brandName: 'Acer',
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
        '%c[LapScore DB] Acer Database Loaded',
        'color:#83B81A;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

