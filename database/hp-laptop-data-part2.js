/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * HP Laptop Database — Part 2
 * ZBook, Chromebook, Stream, Essential, HP Series, Dragonfly, Fortis, Pro x360
 * + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._LSDB_PART1;
    delete window._LSDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── ZBook ──
        'ZBook': [
            ['Firefly 14 G8','ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.40, 109990, 0],
            ['Firefly 14 G9','ci7-1255u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.40, 119990, 0],
            ['Power 15 G8',  'ci7-11800h','rtxa2000', 'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Aluminum', 2.01, 149990, 55],
            ['Power 16 G9',  'ci7-12700h','rtxa2000', 'd16-wuxga-ips-60',  32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.01, 169990, 55],
            ['Studio 16 G9', 'ci9-12900h','rtxa2000', 'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 1.73, 199990, 55],
            ['Fury 15 G8',   'ci9-11950h','rtxa3000', 'd15-fhd-ips-60',    32, 'DDR4',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 229990, 95],
            ['Fury 16 G9',   'ci9-12900h','rtxa4500', 'd16-wuxga-ips-120', 64, 'DDR5',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 279990, 120],
        ],

        // ── ZBook Firefly ──
        'ZBook Firefly': [
            ['14 G8',        'ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.40, 109990, 0],
            ['14 G9',        'ci7-1255u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.40, 119990, 0],
            ['14 G10',       'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.40, 124990, 0],
            ['14 G11',       'cu7-155u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 134990, 0],
            ['16 G9',        'ci7-1255u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 76, 'Aluminum', 1.79, 129990, 0],
            ['16 G10',       'ci7-1355u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 76, 'Aluminum', 1.79, 139990, 0],
        ],

        // ── ZBook Power ──
        'ZBook Power': [
            ['15 G8',        'ci7-11800h','rtxa2000',  'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Aluminum', 2.01, 149990, 55],
            ['15 G9',        'ci7-12700h','rtxa2000',  'd15-fhd-ips-60',    32, 'DDR5',    512,  'Gen 4 NVMe', 83, 'Aluminum', 2.01, 159990, 55],
            ['16 G9',        'ci7-12700h','rtxa2000',  'd16-wuxga-ips-60',  32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.01, 169990, 55],
            ['16 G11',       'cu7-155h',  'rtx1000ada','d16-wuxga-ips-60',  32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.01, 179990, 55],
        ],

        // ── ZBook Fury ──
        'ZBook Fury': [
            ['15 G8',        'ci9-11950h','rtxa3000',  'd15-fhd-ips-60',    32, 'DDR4',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 229990, 95],
            ['15 G9',        'ci9-12900h','rtxa3000',  'd15-fhd-ips-60',    32, 'DDR5',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 249990, 95],
            ['16 G9',        'ci9-12900h','rtxa4500',  'd16-wuxga-ips-120', 64, 'DDR5',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 279990, 120],
            ['16 G11',       'ci9-14900hx','rtx3500ada','d16-wuxga-ips-120',64, 'DDR5',    1000, 'Gen 4 NVMe', 94, 'Aluminum', 2.60, 299990, 115],
        ],

        // ── ZBook Studio ──
        'ZBook Studio': [
            ['15 G8',        'ci7-11800h','rtxa2000',  'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Aluminum', 1.75, 179990, 55],
            ['16 G9',        'ci9-12900h','rtxa2000',  'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 1.73, 199990, 55],
            ['16 G10',       'ci9-13950hx','rtxa3000', 'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 1.73, 229990, 75],
            ['16 G11',       'cu9-185h',  'rtx2000ada','d16-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 83, 'Aluminum', 1.73, 239990, 65],
        ],

        // ── ZBook Create ──
        'ZBook Create': [
            ['G7',           'ci9-10885h','rtx2070mq','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 83, 'Aluminum', 2.01, 169990, 80],
            ['G8',           'ci9-11950h','rtx3060',  'd15-fhd-ips-60',    32, 'DDR4',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.01, 189990, 85],
            ['G9',           'ci9-12900h','rtx3060',  'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Aluminum', 1.85, 209990, 85],
        ],

        // ── Chromebook ──
        'Chromebook': [
            ['11A G8',       'cn4500',    null,       'd11-hd-ips-60',     4,  'DDR4',    32,   'eMMC',       47, 'Plastic',  1.43, 22990,  0],
            ['14a',          'cn4500',    null,       'd14-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.46, 24990,  0],
            ['14b',          'ath3015',   null,       'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.58, 27990,  0],
            ['15a',          'pn6000',    null,       'd15-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.86, 27990,  0],
            ['x360 14',      'ci3-1115g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 47, 'Plastic',  1.65, 39990,  0],
        ],

        // ── Chromebook x360 ──
        'Chromebook x360': [
            ['12b',          'cn4500',    null,       'd12-hd-ips-60',     4,  'DDR4',    32,   'eMMC',       40, 'Plastic',  1.35, 24990,  0],
            ['14b',          'ath3015',   null,       'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.65, 29990,  0],
            ['14c',          'ci3-1115g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 47, 'Plastic',  1.65, 37990,  0],
            ['14a',          'pn6000',    null,       'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.52, 26990,  0],
        ],

        // ── Stream ──
        'Stream': [
            ['11',           'cn4020',    null,       'd11-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       37, 'Plastic',  1.04, 19990,  0],
            ['14',           'cn4020',    null,       'd14-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       37, 'Plastic',  1.47, 21990,  0],
            ['14-cb',        'cn4000',    null,       'd14-hd-ips-60',     4,  'DDR4',    32,   'eMMC',       37, 'Plastic',  1.47, 19990,  0],
        ],

        // ── Essential ──
        'Essential': [
            ['14',           'cn4500',    null,       'd14-hd-ips-60',     4,  'DDR4',    128,  'Gen 3 NVMe', 41, 'Plastic',  1.47, 24990,  0],
            ['15',           'ci3-1115g4',null,       'd15-hd-ips-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.74, 29990,  0],
            ['17',           'ci3-1115g4',null,       'd17-hd-ips-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  2.10, 32990,  0],
        ],

        // ── HP 14 ──
        'HP 14': [
            ['14-dq',        'ci3-1125g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.42, 34990,  0],
            ['14-dy',        'ci3-1215u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.42, 37990,  0],
            ['14s-dq',       'ci3-1215u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.46, 35990,  0],
            ['14s-dy',       'ci3-1315u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 41, 'Plastic',  1.46, 39990,  0],
            ['14s-fq',       'r3-5300u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.46, 32990,  0],
        ],

        // ── HP 15 ──
        'HP 15': [
            ['15-dw',        'ci3-1115g4',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.75, 34990,  0],
            ['15s-du',       'ci3-1115g4',null,       'd15-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.74, 32990,  0],
            ['15s-dy',       'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 41, 'Plastic',  1.69, 42990,  0],
            ['15s-eq',       'r5-5500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.69, 39990,  0],
            ['15-fc',        'r5-7530u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.69, 41990,  0],
        ],

        // ── HP 17 ──
        'HP 17': [
            ['17-cp',        'r5-5500u',  null,       'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  2.08, 44990,  0],
            ['17-cn',        'ci5-1135g7',null,       'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  2.08, 49990,  0],
            ['17-by',        'ci5-1035g1',null,       'd17-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  2.08, 42990,  0],
            ['17-bs',        'ci5-8250u', null,       'd17-hd-ips-60',     8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  2.10, 39990,  0],
        ],

        // ── HP 250 Series ──
        'HP 250 Series': [
            ['250 G7',       'ci5-1035g1',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.78, 39990,  0],
            ['250 G8',       'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.74, 42990,  0],
            ['250 G9',       'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 41, 'Plastic',  1.74, 46990,  0],
            ['250 G10',      'ci5-1335u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.74, 49990,  0],
            ['250 G11',      'cu5-125u',  null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.74, 56990,  0],
        ],

        // ── HP 255 Series ──
        'HP 255 Series': [
            ['255 G7',       'r5-3500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.78, 35990,  0],
            ['255 G8',       'r5-5500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.74, 38990,  0],
            ['255 G9',       'r5-7530u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.74, 42990,  0],
            ['255 G10',      'r5-7530u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 45, 'Plastic',  1.74, 44990,  0],
            ['255 G11',      'r5-8640hs', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.74, 49990,  0],
        ],

        // ── HP 240 Series ──
        'HP 240 Series': [
            ['240 G7',       'ci5-8265u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.53, 37990,  0],
            ['240 G8',       'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.47, 42990,  0],
            ['240 G9',       'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 41, 'Plastic',  1.47, 46990,  0],
            ['240 G10',      'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.47, 49990,  0],
            ['240 G11',      'cu5-125u',  null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.47, 54990,  0],
        ],

        // ── HP Dragonfly ──
        'HP Dragonfly': [
            ['Dragonfly G2',  'ci7-1165g7',null,      'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 149990, 0],
            ['Dragonfly G3',  'ci7-1255u', null,      'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 169990, 0],
            ['Dragonfly G4',  'ci7-1365u', null,      'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 179990, 0],
            ['Dragonfly G5',  'cu7-155u',  null,      'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 199990, 0],
        ],

        // ── Dragonfly G Series (cross-references HP Dragonfly) ──
        'Dragonfly G Series': [
            ['G2',           'ci7-1165g7',null,       'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 149990, 0],
            ['G3',           'ci7-1255u', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 169990, 0],
            ['G4',           'ci7-1365u', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 179990, 0],
            ['G5',           'cu7-155u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Mixed',    0.99, 199990, 0],
        ],

        // ── HP Fortis ──
        'HP Fortis': [
            ['Fortis 11 G9', 'cn4500',    null,       'd11-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       47, 'Plastic',  1.46, 29990,  0],
            ['Fortis 11 G10','pn200',     null,       'd11-hd-ips-60',     4,  'LPDDR5',  64,   'eMMC',       47, 'Plastic',  1.46, 32990,  0],
            ['Fortis 14',    'ci3-1215u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.58, 39990,  0],
            ['Fortis 14 G10','ci3-1315u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Plastic',  1.58, 42990,  0],
        ],

        // ── HP Pro x360 ──
        'HP Pro x360': [
            ['435 G8',       'r5-5600u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Aluminum', 1.36, 64990,  0],
            ['440 G9',       'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.49, 69990,  0],
            ['435 G9',       'r5-5625u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.36, 67990,  0],
            ['435 G10',      'r5-7530u',  null,       'd13-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.36, 72990,  0],
        ],
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PART1_MODELS, PART2_MODELS);

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-hp',
            brandId: 'brand-hp',
            brandName: 'HP',
            isActive: true,
            sortOrder: 1,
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

        // Track dedup by composite key
        const cpuIdMap = {};     // cpuKey → cpuId
        const gpuIdMap = {};     // gpuKey → gpuId
        const displayIdMap = {}; // dispKey → displayId

        // Helper: resolve or create CPU
        function resolveCpu(cpuKey) {
            if (cpuIdMap[cpuKey]) return cpuIdMap[cpuKey];
            const src = CPU[cpuKey];
            if (!src) throw new Error('Unknown CPU: ' + cpuKey);
            cpuIdx++;
            const id = 'hp-cpu-' + cpuIdx;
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

        // Helper: resolve or create GPU
        function resolveGpu(dgpuKey, cpuKey) {
            if (dgpuKey === null) {
                // Integrated GPU — derive from CPU
                const intKey = '_int_' + cpuKey;
                if (gpuIdMap[intKey]) return gpuIdMap[intKey];
                const src = CPU[cpuKey];
                gpuIdx++;
                const id = 'hp-gpu-' + gpuIdx;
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
            const id = 'hp-gpu-' + gpuIdx;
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

        // Helper: resolve or create Display
        function resolveDisplay(dispKey) {
            if (displayIdMap[dispKey]) return displayIdMap[dispKey];
            const src = DISP[dispKey];
            if (!src) throw new Error('Unknown Display: ' + dispKey);
            displayIdx++;
            const id = 'hp-disp-' + displayIdx;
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

        // Build families and models
        const familyNames = Object.keys(ALL_MODELS);
        familyNames.forEach(function (familyName) {
            const modelList = ALL_MODELS[familyName];
            if (!modelList || modelList.length === 0) return;

            familyIdx++;
            const familyId = 'hp-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-hp',
                familyName: familyName,
                category: category,
                isActive: true,
                sortOrder: familyIdx,
            };

            modelList.forEach(function (m) {
                // m = [modelNum, cpuKey, dgpuKey, dispKey, ram, ramType, storage, storageType, battery, material, weight, price, tgp]
                const modelNumber = m[0];
                const cpuKey = m[1];
                const dgpuKey = m[2];
                const dispKey = m[3];
                const ramGb = m[4];
                const ramType = m[5];
                const storageGb = m[6];
                const storageType = m[7];
                const batteryWh = m[8];
                const material = m[9];
                const weightKg = m[10];
                const price = m[11];
                const gpuTgp = m[12];

                modelIdx++;
                const modelId = 'hp-mod-' + modelIdx;

                configIdx++;
                const configId = 'hp-cfg-' + configIdx;

                const cpuId = resolveCpu(cpuKey);
                const gpuId = resolveGpu(dgpuKey, cpuKey);
                const displayId = resolveDisplay(dispKey);

                // Determine if this has Pro Mode data
                const hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-hp',
                    modelNumber: modelNumber,
                    displayName: 'HP ' + familyName + ' ' + modelNumber,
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

                // Normalized lookup key
                var normalizedMN = modelNumber.toLowerCase().replace(/[\s\-_\/]/g, '');

                modelLookup.push({
                    normalizedValue: normalizedMN,
                    lookupValue: modelNumber,
                    displayLabel: modelNumber,
                    lookupType: 'model_number',
                    brandName: 'HP',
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

    // Merge into existing LapScoreDatabase if present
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
        '%c[LapScore DB] HP Database Loaded',
        'color:#00a2ff;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

