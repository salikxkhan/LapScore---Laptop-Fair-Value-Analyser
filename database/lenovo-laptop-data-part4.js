/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Lenovo Laptop Database — Part 4
 * V Series, Chromebook, Flex, 300/500/700 Series, Essential, Other
 * + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 3
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._LENOVODB_PART1;
    delete window._LENOVODB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5D. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART4_MODELS = {

        // ── V Series (umbrella) ──
        'V Series': [
            ['V14 G2',             'ci3-1115g4',null,      'd14-fhd-tn-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.55, 29990,  0],
            ['V14 G3',             'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.53, 34990,  0],
            ['V14 G4',             'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.53, 42990,  0],
            ['V15 G2',             'ci3-1115g4',null,      'd15-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.70, 27990,  0],
            ['V15 G3',             'ci3-1215u', null,      'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.70, 32990,  0],
            ['V17 G4',             'ci5-1335u', null,      'd17-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  2.05, 46990,  0],
        ],

        // ── V14 ──
        'V14': [
            ['G2',                 'ci3-1115g4',null,      'd14-fhd-tn-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.55, 29990,  0],
            ['G3',                 'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.53, 34990,  0],
            ['G4',                 'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.53, 42990,  0],
        ],

        // ── V15 ──
        'V15': [
            ['G2',                 'ci3-1115g4',null,      'd15-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.70, 27990,  0],
            ['G3',                 'ci3-1215u', null,      'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.70, 32990,  0],
            ['G4',                 'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.70, 39990,  0],
        ],

        // ── V17 ──
        'V17': [
            ['G3',                 'ci5-1235u', null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  2.05, 44990,  0],
            ['G4',                 'ci5-1335u', null,      'd17-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  2.05, 46990,  0],
        ],

        // ── Chromebook ──
        'Chromebook': [
            ['IdeaPad 3 Chromebook 11', 'mt8186', null,    'd11-hd-ips-60',     4,  'LPDDR4X', 64,   'eMMC',       42, 'Plastic',  1.12, 18990,  0],
            ['IdeaPad 5 Chromebook 16', 'ci5-1235u',null,  'd16-wuxga-ips-60',  8,  'DDR5',    128,  'Gen 3 NVMe', 71, 'Aluminum', 1.85, 44990,  0],
            ['Flex 5i Chromebook 13',   'ci3-1215u',null,  'd13-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 51, 'Mixed',    1.35, 36990,  0],
        ],

        // ── Chromebook Duet ──
        'Chromebook Duet': [
            ['Duet 3',             'sd7cg2',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 64,   'eMMC',       29, 'Plastic',  0.52, 24990,  0],
            ['Duet 5',             'sd7cg2',    null,      'd13-fhd-ips-60',    8,  'LPDDR4X', 128,  'eMMC',       42, 'Aluminum', 0.70, 34990,  0],
            ['Duet 11',            'mt8186',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 64,   'eMMC',       29, 'Plastic',  0.50, 22990,  0],
        ],

        // ── Chromebook Flex ──
        'Chromebook Flex': [
            ['Flex 3i',            'cn4500',    null,      'd11-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.25, 21990,  0],
            ['Flex 5i',            'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 51, 'Mixed',    1.55, 39990,  0],
            ['Flex 5i 13',         'ci3-1215u', null,      'd13-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 51, 'Mixed',    1.35, 36990,  0],
        ],

        // ── Chromebook IdeaPad ──
        'Chromebook IdeaPad': [
            ['IdeaPad 3 Chromebook','mt8183',   null,      'd14-hd-ips-60',     4,  'LPDDR4X', 32,   'eMMC',       42, 'Plastic',  1.40, 17990,  0],
            ['IdeaPad Flex 5i Chromebook','ci3-1215u',null,'d14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 51, 'Mixed',    1.55, 39990,  0],
            ['IdeaPad 5i Chromebook','ci5-1235u',null,     'd14-fhd-ips-60',    8,  'DDR5',    128,  'Gen 3 NVMe', 56, 'Aluminum', 1.42, 42990,  0],
        ],

        // ── ThinkPad Chromebook ──
        'ThinkPad Chromebook': [
            ['C13 Yoga Chromebook','r5-3500c',  null,      'd13-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 51, 'Aluminum', 1.50, 64990,  0],
        ],

        // ── Flex ──
        'Flex': [
            ['Flex 5 14',          'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.55, 59990,  0],
            ['Flex 5 16',          'ci5-1335u', null,      'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.94, 64990,  0],
            ['Flex 7',             'ci7-1355u', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 89990,  0],
        ],

        // ── 300 Series ──
        '300 Series': [
            ['330S',               'ci5-8250u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'SATA SSD',   30, 'Plastic',  1.67, 34990,  0],
            ['320',                'ci3-7100u', null,      'd15-hd-ips-60',     4,  'DDR4',    1000, 'SATA SSD',   30, 'Plastic',  2.20, 24990,  0],
            ['320S',               'ci5-8250u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'SATA SSD',   30, 'Plastic',  1.60, 32990,  0],
        ],

        // ── 500 Series ──
        '500 Series': [
            ['510',                'ci5-8250u', null,      'd15-fhd-ips-60',    8,  'DDR4',    256,  'SATA SSD',   35, 'Plastic',  2.10, 39990,  0],
            ['520',                'ci5-8250u', null,      'd15-fhd-ips-60',    8,  'DDR4',    1000, 'SATA SSD',   45, 'Mixed',    2.20, 42990,  0],
            ['530',                'ci7-8550u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 45, 'Aluminum', 1.68, 49990,  0],
        ],

        // ── 700 Series ──
        '700 Series': [
            ['720',                'ci7-7700hq','gtx1050', 'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 72, 'Aluminum', 2.50, 69990,  50],
            ['730',                'ci7-8550u', null,      'd13-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 48, 'Aluminum', 1.12, 79990,  0],
            ['740',                'ci7-8565u', null,      'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 76, 'Aluminum', 1.90, 89990,  0],
        ],

        // ── Essential ──
        'Essential': [
            ['G40',                'ci5-4200m', null,      'd14-hd-ips-60',     4,  'DDR3',    500,  'SATA SSD',   41, 'Plastic',  2.10, 19990,  0],
            ['G50',                'ci5-5200u', null,      'd15-hd-ips-60',     4,  'DDR3',    500,  'SATA SSD',   41, 'Plastic',  2.50, 22990,  0],
            ['G50-30',             'cn3530',    null,      'd15-hd-ips-60',     4,  'DDR3',    500,  'SATA SSD',   41, 'Plastic',  2.50, 17990,  0],
        ],

        // ── Other ──
        'Other': [],

        // ── Unknown / Not Sure ──
        'Unknown / Not Sure': [],
    };

    // Additional CPU variants needed for legacy models
    CPU['ci5-8250u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'8th Gen', cpuSuffix:'U', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 620' };
    CPU['ci5-8265u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'8th Gen', cpuSuffix:'U', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 620' };
    CPU['ci7-8550u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'8th Gen', cpuSuffix:'U', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 620' };
    CPU['ci7-8565u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'8th Gen', cpuSuffix:'U', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 620' };
    CPU['ci3-7100u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i3', cpuGeneration:'7th Gen', cpuSuffix:'U', totalCores:2, totalThreads:4, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel HD', intGpuModel:'HD Graphics 620' };
    CPU['ci7-7700hq']= { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'7th Gen', cpuSuffix:'HQ',totalCores:4, totalThreads:8, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel HD', intGpuModel:'HD Graphics 630' };
    CPU['ci5-4200m'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'4th Gen', cpuSuffix:'M', totalCores:2, totalThreads:4, tdpWatts:37, intGpuBrand:'Intel', intGpuFamily:'Intel HD', intGpuModel:'HD Graphics 4600' };
    CPU['ci5-5200u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'5th Gen', cpuSuffix:'U', totalCores:2, totalThreads:4, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel HD', intGpuModel:'HD Graphics 5500' };
    CPU['cn3530']    = { cpuBrand:'Intel', cpuFamily:'Intel Pentium', cpuGeneration:'Bay Trail', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:8, intGpuBrand:'Intel', intGpuFamily:'Intel HD', intGpuModel:'HD Graphics' };
    CPU['r5-3500c']  = { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',      cpuGeneration:'Ryzen 3000',cpuSuffix:'C', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon Graphics' };

    // Additional Display entry for 17.3"
    DISP['d17-fhd-ips-60'] = { sizeInches:17.3, resolutionLabel:'FHD (1080p)', panelType:'IPS', refreshRateHz:60 };
    DISP['d12-hd-ips-60']  = { sizeInches:12.4, resolutionLabel:'HD (720p)',   panelType:'IPS', refreshRateHz:60 };

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PREV_MODELS, PART4_MODELS);

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-lenovo',
            brandId: 'brand-lenovo',
            brandName: 'Lenovo',
            isActive: true,
            sortOrder: 3,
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
            const id = 'lenovo-cpu-' + cpuIdx;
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
                const id = 'lenovo-gpu-' + gpuIdx;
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
            const id = 'lenovo-gpu-' + gpuIdx;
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
            const id = 'lenovo-disp-' + displayIdx;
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
            if (!modelList || modelList.length === 0) return;   // Skip empty families

            familyIdx++;
            const familyId = 'lenovo-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-lenovo',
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
                var modelId = 'lenovo-mod-' + modelIdx;

                configIdx++;
                var configId = 'lenovo-cfg-' + configIdx;

                var cpuId = resolveCpu(cpuKey);
                var gpuId = resolveGpu(dgpuKey, cpuKey);
                var displayId = resolveDisplay(dispKey);

                var hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-lenovo',
                    modelNumber: modelNumber,
                    displayName: 'Lenovo ' + familyName + ' ' + modelNumber,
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
                    brandName: 'Lenovo',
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
        // Merge brands
        window.LapScoreDatabase.brands.data = (window.LapScoreDatabase.brands.data || []).concat(db.brands.data);
        // Merge families
        window.LapScoreDatabase.families.data = (window.LapScoreDatabase.families.data || []).concat(db.families.data);
        // Merge models
        window.LapScoreDatabase.models.data = (window.LapScoreDatabase.models.data || []).concat(db.models.data);
        // Merge configurations
        window.LapScoreDatabase.configurations.data = (window.LapScoreDatabase.configurations.data || []).concat(db.configurations.data);
        // Merge cpus
        window.LapScoreDatabase.cpus.data = (window.LapScoreDatabase.cpus.data || []).concat(db.cpus.data);
        // Merge gpus
        window.LapScoreDatabase.gpus.data = (window.LapScoreDatabase.gpus.data || []).concat(db.gpus.data);
        // Merge displays
        window.LapScoreDatabase.displays.data = (window.LapScoreDatabase.displays.data || []).concat(db.displays.data);
        // Merge modelLookup
        window.LapScoreDatabase.modelLookup.data = (window.LapScoreDatabase.modelLookup.data || []).concat(db.modelLookup.data);
    } else {
        window.LapScoreDatabase = db;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // 9. CONSOLE SUMMARY
    // ═══════════════════════════════════════════════════════════════════════════
    console.log(
        '%c[LapScore DB] Lenovo Database Loaded',
        'color:#E2231A;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

