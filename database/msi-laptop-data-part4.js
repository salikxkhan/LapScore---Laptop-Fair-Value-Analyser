/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MSI Laptop Database — Part 4
 * Legacy Series (GF/GL/GP/GS/GT/GE/WS) + Other + Unknown + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV } = window._MSIDB_PART1;
    delete window._MSIDB_PART1;

    const PART4 = {

        // ── GF Series ──
        'GF Series': [
            ['GF63',              'ci5-12450h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 64990,  40],
            ['GF65',              'ci5-10300h', 'gtx1660ti', 'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 79990,  60],
            ['GF66',              'ci5-12500h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.10, 99990,  80],
            ['GF76',              'ci7-12700h', 'rtx3060',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 119990, 95],
        ],

        // ── GL Series ──
        'GL Series': [
            ['GL65',              'ci5-10300h', 'gtx1650',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.30, 64990,  40],
            ['GL66',              'ci5-11400h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 53.5, 'Plastic',  2.25, 89990,  75],
            ['GL76',              'ci7-11800h', 'rtx3060',   'd17-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 53.5, 'Plastic',  2.60, 109990, 85],
        ],

        // ── GP Series ──
        'GP Series': [
            ['GP66',              'ci7-12700h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.10, 129990, 100],
            ['GP67',              'ci7-12700h', 'rtx3070ti', 'd15-qhd-ips-165',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.20, 169990, 125],
            ['GP76',              'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 189990, 125],
            ['GP77',              'ci7-13700h', 'rtx4060',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 169990, 115],
        ],

        // ── GS Series ──
        'GS Series': [
            ['GS65',              'ci7-10750h', 'rtx2060',   'd15-fhd-ips-240',   16, 'DDR4',    512, 'Gen 3 NVMe', 82.0, 'Aluminum', 1.88, 139990, 65],
            ['GS66',              'ci7-12700h', 'rtx3060',   'd15-fhd-ips-240',   16, 'DDR5',    512, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.10, 179990, 100],
            ['GS77',              'ci7-12700h', 'rtx3080',   'd17-qhd-ips-240',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 249990, 120],
        ],

        // ── GT Series ──
        'GT Series': [
            ['GT76',              'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 379990, 175],
            ['GT77',              'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 399990, 175],
            ['GT83',              'ci9-14900hx','rtx4090',   'd18-uhd-miniled-120',128,'DDR5',   4000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 549990, 175],
        ],

        // ── GE Series ──
        'GE Series': [
            ['GE66',              'ci7-12700h', 'rtx3070ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.25, 219990, 125],
            ['GE67',              'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.38, 279990, 150],
            ['GE76',              'ci7-12700h', 'rtx3080',   'd17-fhd-ips-360',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.90, 249990, 130],
            ['GE77',              'ci9-12900hx','rtx3080ti', 'd17-qhd-ips-240',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.99, 329990, 175],
            ['GE78',              'ci9-13980hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.60, 249990, 120],
        ],

        // ── Workstation ──
        'Workstation': [
            ['WS65',              'ci7-10875h', 'rtxa3000',  'd15-fhd-ips-144',   32, 'DDR4',   1000, 'Gen 3 NVMe', 82.0, 'Aluminum', 1.88, 219990, 80],
            ['WS66',              'ci7-12700h', 'rtxa3000',  'd15-fhd-ips-144',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.10, 239990, 80],
            ['WS76',              'ci7-12700h', 'rtxa5000',  'd17-fhd-ips-144',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 339990, 140],
        ],

        // ── WS Series ──
        'WS Series': [
            ['WS65',              'ci7-10875h', 'rtxa3000',  'd15-fhd-ips-144',   32, 'DDR4',   1000, 'Gen 3 NVMe', 82.0, 'Aluminum', 1.88, 219990, 80],
            ['WS66',              'ci7-12700h', 'rtxa3000',  'd15-fhd-ips-144',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.10, 239990, 80],
            ['WS76',              'ci7-12700h', 'rtxa5000',  'd17-fhd-ips-144',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 339990, 140],
        ],

        // ── Other & Unknown ──
        'Other': [],
        'Unknown / Not Sure': [],
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PREV, PART4);

    // ═══════════════════════════════════════════════════════════════════════════
    // DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════
    function buildDatabase() {
        const brand = {
            id: 'brand-msi',
            brandId: 'brand-msi',
            brandName: 'MSI',
            isActive: true,
            sortOrder: 6,
            createdAt: new Date().toISOString(),
        };

        const families = {};
        const models = {};
        const configurations = {};
        const cpus = {};
        const gpus = {};
        const displays = {};
        const modelLookup = [];

        let familyIdx = 0, modelIdx = 0, configIdx = 0, cpuIdx = 0, gpuIdx = 0, displayIdx = 0;
        const cpuIdMap = {}, gpuIdMap = {}, displayIdMap = {};

        function resolveCpu(cpuKey) {
            if (cpuIdMap[cpuKey]) return cpuIdMap[cpuKey];
            var src = CPU[cpuKey];
            if (!src) throw new Error('Unknown CPU: ' + cpuKey);
            cpuIdx++;
            var id = 'msi-cpu-' + cpuIdx;
            cpuIdMap[cpuKey] = id;
            cpus[id] = { id:id, cpuId:id, cpuBrand:src.cpuBrand, cpuFamily:src.cpuFamily, cpuGeneration:src.cpuGeneration, cpuSuffix:src.cpuSuffix, totalCores:src.totalCores, totalThreads:src.totalThreads, tdpWatts:src.tdpWatts };
            return id;
        }

        function resolveGpu(dgpuKey, cpuKey) {
            if (dgpuKey === null) {
                var intKey = '_int_' + cpuKey;
                if (gpuIdMap[intKey]) return gpuIdMap[intKey];
                var src = CPU[cpuKey];
                gpuIdx++;
                var id = 'msi-gpu-' + gpuIdx;
                gpuIdMap[intKey] = id;
                gpus[id] = { id:id, gpuId:id, isDedicated:false, gpuBrand:src.intGpuBrand, gpuFamily:src.intGpuFamily, gpuModel:src.intGpuModel, vramGb:0, vramType:'Shared' };
                return id;
            }
            if (gpuIdMap[dgpuKey]) return gpuIdMap[dgpuKey];
            var src = DGPU[dgpuKey];
            if (!src) throw new Error('Unknown GPU: ' + dgpuKey);
            gpuIdx++;
            var id = 'msi-gpu-' + gpuIdx;
            gpuIdMap[dgpuKey] = id;
            gpus[id] = { id:id, gpuId:id, isDedicated:true, gpuBrand:src.gpuBrand, gpuFamily:src.gpuFamily, gpuModel:src.gpuModel, vramGb:src.vramGb, vramType:src.vramType };
            return id;
        }

        function resolveDisplay(dispKey) {
            if (displayIdMap[dispKey]) return displayIdMap[dispKey];
            var src = DISP[dispKey];
            if (!src) throw new Error('Unknown Display: ' + dispKey);
            displayIdx++;
            var id = 'msi-disp-' + displayIdx;
            displayIdMap[dispKey] = id;
            displays[id] = { id:id, displayId:id, sizeInches:src.sizeInches, resolutionLabel:src.resolutionLabel, panelType:src.panelType, refreshRateHz:src.refreshRateHz };
            return id;
        }

        Object.keys(ALL_MODELS).forEach(function (familyName) {
            var modelList = ALL_MODELS[familyName];
            if (!modelList || modelList.length === 0) return;

            familyIdx++;
            var familyId = 'msi-fam-' + familyIdx;
            var category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = { id:familyId, familyId:familyId, brandId:'brand-msi', familyName:familyName, category:category, isActive:true, sortOrder:familyIdx };

            modelList.forEach(function (m) {
                modelIdx++;
                configIdx++;
                var modelId = 'msi-mod-' + modelIdx;
                var configId = 'msi-cfg-' + configIdx;
                var cpuId = resolveCpu(m[1]);
                var gpuId = resolveGpu(m[2], m[1]);
                var displayId = resolveDisplay(m[3]);

                models[modelId] = { id:modelId, modelId:modelId, familyId:familyId, brandId:'brand-msi', modelNumber:m[0], displayName:'MSI ' + familyName + ' ' + m[0], isActive:true, sortOrder:modelIdx };

                configurations[configId] = {
                    id:configId, configurationId:configId, modelId:modelId,
                    cpuId:cpuId, gpuId:gpuId, displayId:displayId,
                    ramCapacityGb:m[4], ramType:m[5], storageCapacityGb:m[6], storageType:m[7],
                    batteryCapacityWh:m[8], buildMaterial:m[9], weightKg:m[10],
                    currentPrice:m[11], gpuTgpActual:m[12],
                    verificationStatus:'verified', confidenceLevel:90, completenessPercentage:100,
                    isActive:true, createdAt:new Date().toISOString()
                };

                var normalizedMN = m[0].toLowerCase().replace(/[\s\-_\/]/g, '');
                modelLookup.push({ normalizedValue:normalizedMN, lookupValue:m[0], displayLabel:m[0], lookupType:'model_number', brandName:'MSI', familyName:familyName, familyId:familyId, modelId:modelId, configurationId:configId });
            });
        });

        return {
            metadata: { version:'1.0.0', generatedAt:new Date().toISOString(), brandCount:1, familyCount:Object.keys(families).length, modelCount:Object.keys(models).length, configurationCount:Object.keys(configurations).length, cpuCount:Object.keys(cpus).length, gpuCount:Object.keys(gpus).length, displayCount:Object.keys(displays).length, lookupCount:modelLookup.length },
            brands: { data:[brand] },
            families: { data:Object.values(families) },
            models: { data:Object.values(models) },
            configurations: { data:Object.values(configurations) },
            cpus: { data:Object.values(cpus) },
            gpus: { data:Object.values(gpus) },
            displays: { data:Object.values(displays) },
            modelLookup: { data:modelLookup },
        };
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // BUILD AND MERGE
    // ═══════════════════════════════════════════════════════════════════════════
    var db = buildDatabase();
    if (window.LapScoreSchema && window.LapScoreSchema.enrichDatabase) {
        db = window.LapScoreSchema.enrichDatabase(db);
    }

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

    console.log(
        '%c[LapScore DB] MSI Laptop Database Loaded',
        'color:#FF0000;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

