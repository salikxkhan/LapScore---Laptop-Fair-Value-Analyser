/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 5
 * TravelMate, Extensa, Chromebook, Vero, Spin, Enduro, Acer One Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 4
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ACERDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5E. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART5_MODELS = {

        // ── TravelMate (umbrella) ──
        'TravelMate': [
            ['P214',               'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.60, 49990,  0],
            ['P215',               'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.80, 47990,  0],
            ['P414',               'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Mixed',   1.40, 64990,  0],
            ['X514',               'ci5-1340p', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 79990,  0],
        ],

        // ── TravelMate P Series ──
        'TravelMate P Series': [
            ['P214-53',            'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.60, 49990,  0],
            ['P215-54',            'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.80, 47990,  0],
            ['P214-41',            'r5-5500u',  null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 48, 'Plastic', 1.60, 42990,  0],
            ['P614',               'cu5-125u',  null,      'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Magnesium', 1.19, 89990,  0],
        ],

        // ── TravelMate X Series ──
        'TravelMate X Series': [
            ['X514',               'ci5-1340p', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 79990,  0],
            ['X5',                 'cu7-155h',  null,      'd14-28k-oled-90',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Magnesium', 1.24, 99990,  0],
            ['X3',                 'cu5-125h',  null,      'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Magnesium', 1.10, 89990,  0],
        ],

        // ── TravelMate Spin ──
        'TravelMate Spin': [
            ['Spin P214',          'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Mixed',   1.55, 54990,  0],
            ['Spin P414',          'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Mixed',   1.45, 69990,  0],
            ['Spin B3',            'pn200',     null,      'd11-hd-ips-60',     4,  'DDR4',    128,  'eMMC',       42, 'Plastic', 1.30, 24990,  0],
        ],

        // ── TravelMate B Series ──
        'TravelMate B Series': [
            ['B311',               'pn200',     null,      'd11-hd-ips-60',     4,  'DDR4',    128,  'eMMC',       42, 'Plastic', 1.30, 22990,  0],
            ['B3',                 'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.50, 32990,  0],
            ['B5',                 'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.80, 39990,  0],
        ],

        // ── Extensa (umbrella) ──
        'Extensa': [
            ['EX214',              'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.60, 29990,  0],
            ['EX215',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic', 1.80, 34990,  0],
            ['EX215-54',           'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.80, 36990,  0],
            ['EX314',              'ci3-1315u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic', 1.60, 32990,  0],
        ],

        // ── Extensa 15 ──
        'Extensa 15': [
            ['EX215-22',           'ath3050u',  null,      'd15-fhd-tn-60',     4,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.90, 22990,  0],
            ['EX215-54',           'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.80, 36990,  0],
            ['EX215-55',           'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.80, 39990,  0],
        ],

        // ── Extensa 14 ──
        'Extensa 14': [
            ['EX214-54',           'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.60, 34990,  0],
            ['EX214-55',           'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.60, 37990,  0],
        ],

        // ── Chromebook (umbrella) ──
        'Chromebook': [
            ['CB311',              'mt8183',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 32,   'eMMC',       34, 'Plastic', 1.06, 16990,  0],
            ['CB314',              'cn4020',    null,      'd14-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       42, 'Plastic', 1.50, 18990,  0],
            ['CB315',              'cn4500',    null,      'd15-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       42, 'Plastic', 1.80, 19990,  0],
            ['CB515',              'ci3-1115g4',null,      'd15-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Aluminum', 1.70, 34990,  0],
            ['CB516',              'ci5-1135g7',null,      'd16-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 56, 'Aluminum', 1.90, 39990,  0],
        ],

        // ── Chromebook Spin ──
        'Chromebook Spin': [
            ['CP311',              'mt8183',    null,      'd11-hd-ips-60',     4,  'LPDDR4X', 32,   'eMMC',       34, 'Mixed',   1.15, 19990,  0],
            ['CP314',              'cn4500',    null,      'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       42, 'Mixed',   1.50, 24990,  0],
            ['CP514',              'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Aluminum', 1.37, 39990,  0],
            ['CP516',              'ci5-1235u', null,      'd16-fhd-ips-60',    8,  'DDR5',    128,  'Gen 3 NVMe', 56, 'Aluminum', 1.70, 44990,  0],
        ],

        // ── Chromebook 315 ──
        'Chromebook 315': [
            ['CB315',              'cn4500',    null,      'd15-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       42, 'Plastic', 1.80, 19990,  0],
        ],

        // ── Chromebook 514 ──
        'Chromebook 514': [
            ['CB514',              'ci3-1115g4',null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Aluminum', 1.40, 32990,  0],
        ],

        // ── Chromebook 516 ──
        'Chromebook 516': [
            ['CB516',              'ci5-1135g7',null,      'd16-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 56, 'Aluminum', 1.90, 39990,  0],
        ],

        // ── Chromebook Plus ──
        'Chromebook Plus': [
            ['CB514',              'ci3-1315u', null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Aluminum', 1.40, 34990,  0],
            ['CB515',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 56, 'Aluminum', 1.70, 42990,  0],
            ['CB516',              'ci5-1335u', null,      'd16-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 56, 'Aluminum', 1.90, 44990,  0],
        ],

        // ── Vero ──
        'Vero': [
            ['AV14',               'ci5-1335u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Recycled Plastic', 1.44, 54990,  0],
            ['AV15',               'ci5-1335u', null,      'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Recycled Plastic', 1.80, 52990,  0],
            ['AV16',               'cu5-125h',  null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 65, 'Recycled Plastic', 1.90, 64990,  0],
        ],

        // ── Chromebook Vero ──
        'Chromebook Vero': [
            ['CBV314',             'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Recycled Plastic', 1.50, 29990,  0],
            ['CBV514',             'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    128,  'Gen 3 NVMe', 50, 'Recycled Plastic', 1.50, 34990,  0],
        ],

        // ── Acer One ──
        'Acer One': [
            ['14',                 'pn200',     null,      'd14-hd-tn-60',      4,  'DDR4',    128,  'eMMC',       37, 'Plastic', 1.50, 17990,  0],
            ['14 Z3',              'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.50, 24990,  0],
            ['15',                 'pn200',     null,      'd15-hd-tn-60',      4,  'DDR4',    128,  'eMMC',       37, 'Plastic', 1.80, 18990,  0],
        ],

        // ── Acer One 14 ──
        'Acer One 14': [
            ['Z3-471',             'ci3-10110u',null,      'd14-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 25990,  0],
            ['Z3-472',             'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 27990,  0],
            ['Z3-471G',            'ci3-10110u','mx250',   'd14-fhd-ips-60',    4,  'DDR4',    256,  'Gen 3 NVMe', 37, 'Plastic', 1.60, 32990,  25],
        ],

        // ── TravelLite ──
        'TravelLite': [
            ['TL14',               'ci3-1315u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.40, 29990,  0],
            ['TL15',               'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 1.76, 34990,  0],
        ],
    };

    // Store combined data for Part 6
    const ALL_PART5 = Object.assign({}, PREV_MODELS, PART5_MODELS);
    window._ACERDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART5 };

})();

