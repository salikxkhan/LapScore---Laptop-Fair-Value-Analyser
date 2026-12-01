/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ASUS Laptop Database — Part 2
 * Zenbook, ROG, ROG Strix, ROG Zephyrus, ROG Flow, ROG Ally Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._ASUSDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── Zenbook (umbrella) ──
        'Zenbook': [
            ['UX325',              'ci7-1165g7',null,      'd13-fhd-oled-60',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.14, 79990,  0],
            ['UX3402',             'ci7-1260p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 75, 'Aluminum', 1.39, 89990,  0],
            ['UX3405',             'cu7-155h',  null,      'd14-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 75, 'Aluminum', 1.39, 109990, 0],
            ['UX5406',             'cu7-258v',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.20, 124990, 0],
            ['UM3402',             'r7-7730u',  null,      'd14-28k-oled-90',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 75, 'Aluminum', 1.39, 79990,  0],
        ],

        // ── Zenbook S ──
        'Zenbook S': [
            ['UX5304',             'cu7-155u',  null,      'd13-28k-oled-90',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 63, 'Aluminum', 1.00, 119990, 0],
            ['UX5606',             'cu7-258v',  null,      'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 78, 'Aluminum', 1.18, 139990, 0],
            ['UX3405',             'cu7-155h',  null,      'd14-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.20, 129990, 0],
        ],

        // ── Zenbook Duo ──
        'Zenbook Duo': [
            ['UX8406',             'cu7-155h',  null,      'd14-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.65, 149990, 0],
            ['UX482',              'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 70, 'Aluminum', 1.62, 104990, 0],
            ['UX481',              'ci7-10510u',null,      'd14-fhd-ips-60',    16, 'LPDDR3',  512,  'Gen 3 NVMe', 70, 'Aluminum', 1.60, 94990,  0],
        ],

        // ── Zenbook Pro ──
        'Zenbook Pro': [
            ['UX6502',             'ci9-12900h','rtx3050ti','d15-28k-oled-120',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 76, 'Aluminum', 1.86, 149990, 40],
            ['UX7602',             'ci9-12900h','rtx3060', 'd16-4k-oled-60',    32, 'LPDDR5',  1000, 'Gen 4 NVMe', 96, 'Aluminum', 2.40, 199990, 60],
            ['UX8402',             'ci7-12700h','rtx3050ti','d14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 76, 'Aluminum', 1.70, 139990, 40],
        ],

        // ── Zenbook Flip ──
        'Zenbook Flip': [
            ['UX363',              'ci7-1165g7',null,      'd13-fhd-oled-60',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.30, 84990,  0],
            ['UX564',              'ci7-1165g7','gtx1650ti','d15-fhd-ips-60',   16, 'DDR4',    512,  'Gen 3 NVMe', 96, 'Aluminum', 1.90, 109990, 40],
            ['UP5401',             'ci7-12700h',null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.40, 119990, 0],
            ['UP3404',             'cu7-155h',  null,      'd14-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.35, 134990, 0],
        ],

        // ── Zenbook Fold ──
        'Zenbook Fold': [
            ['UX9702',             'ci7-1260p', null,      'd17-fhd-oled-60',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Mixed',   1.50, 329990, 0],
        ],

        // ── Zenbook A ──
        'Zenbook A': [
            ['14',                 'sdxp8',     null,      'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 72, 'Aluminum', 1.19, 64990,  0],
            ['15',                 'sdxp8',     null,      'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 72, 'Aluminum', 1.40, 69990,  0],
            ['16',                 'sdxe',      null,      'd16-wuxga-ips-60',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 78, 'Aluminum', 1.60, 79990,  0],
        ],

        // ── Zenbook 13 ──
        'Zenbook 13': [
            ['UX325',              'ci7-1165g7',null,      'd13-fhd-oled-60',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.14, 79990,  0],
            ['UM325',              'r7-5700u',  null,      'd13-fhd-oled-60',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.14, 74990,  0],
            ['UX334',              'ci7-10510u',null,      'd13-fhd-ips-60',    16, 'LPDDR3',  512,  'Gen 3 NVMe', 50, 'Aluminum', 1.10, 72990,  0],
        ],

        // ── Zenbook 14 ──
        'Zenbook 14': [
            ['UX3402',             'ci7-1260p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 75, 'Aluminum', 1.39, 89990,  0],
            ['UX3405',             'cu7-155h',  null,      'd14-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 75, 'Aluminum', 1.39, 109990, 0],
            ['UM3402',             'r7-7730u',  null,      'd14-28k-oled-90',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 75, 'Aluminum', 1.39, 79990,  0],
            ['UM425',              'r7-5700u',  null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.40, 64990,  0],
        ],

        // ── Zenbook 15 ──
        'Zenbook 15': [
            ['UX534',              'ci7-10510u','gtx1650', 'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 71, 'Aluminum', 1.70, 99990,  40],
            ['UM3504',             'r7-7735u',  null,      'd15-28k-oled-120',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 75, 'Aluminum', 1.60, 89990,  0],
            ['OLED UM535',         'r7-5800u',  null,      'd15-fhd-oled-60',   16, 'LPDDR4X', 512,  'Gen 3 NVMe', 67, 'Aluminum', 1.40, 79990,  0],
        ],

        // ── Zenbook 16 ──
        'Zenbook 16': [
            ['UX7602',             'ci9-12900h','rtx3060', 'd16-4k-oled-60',    32, 'LPDDR5',  1000, 'Gen 4 NVMe', 96, 'Aluminum', 2.40, 199990, 60],
            ['UX6604',             'cu9-185h',  null,      'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 96, 'Aluminum', 1.85, 149990, 0],
            ['UM5606',             'rai9-hx370',null,      'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 78, 'Aluminum', 1.75, 129990, 0],
        ],

        // ── ROG (umbrella) ──
        'ROG': [
            ['Strix G16 G614',    'ci9-14900hx','rtx4070','d16-wqxga-ips-240', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.50, 179990, 140],
            ['Strix G18 G814',    'ci9-14900hx','rtx4080','d18-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.95, 249990, 150],
            ['SCAR 16 G634',      'ci9-14900hx','rtx4080','d16-nebula-miniled',32, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 2.50, 299990, 150],
            ['SCAR 18 G834',      'ci9-14900hx','rtx4090','d18-nebula-miniled',64, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 3.10, 399990, 175],
            ['Zephyrus G16 GU605','cu7-155h',  'rtx4060', 'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 169990, 100],
        ],

        // ── ROG Strix ──
        'ROG Strix': [
            ['G513',               'r9-5900hx', 'rtx3060', 'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic', 2.30, 109990, 115],
            ['G533',               'ci9-12900h','rtx3070ti','d15-wqhd-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 56, 'Plastic', 2.30, 169990, 125],
            ['G614',               'ci9-14900hx','rtx4060','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.50, 149990, 120],
            ['G814',               'ci9-14900hx','rtx4070','d18-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.95, 199990, 140],
        ],

        // ── ROG Strix G ──
        'ROG Strix G': [
            ['G15 G513',           'r9-5900hx', 'rtx3060', 'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic', 2.30, 109990, 115],
            ['G16 G614',           'ci9-14900hx','rtx4060','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.50, 149990, 120],
            ['G17 G713',           'r9-6900hx', 'rtx3060', 'd17-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Plastic', 2.50, 124990, 115],
            ['G18 G814',           'ci9-14900hx','rtx4070','d18-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.95, 199990, 140],
        ],

        // ── ROG Strix SCAR ──
        'ROG Strix SCAR': [
            ['G533',               'ci9-12900h','rtx3080ti','d15-wqhd-ips-165', 32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.40, 249990, 150],
            ['G634',               'ci9-14900hx','rtx4080','d16-nebula-miniled',32, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 2.50, 299990, 150],
            ['G733',               'ci9-13980hx','rtx4090','d17-wqhd-ips-240', 32, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 2.80, 379990, 175],
            ['G834',               'ci9-14900hx','rtx4090','d18-nebula-miniled',64, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 3.10, 399990, 175],
        ],

        // ── ROG Zephyrus ──
        'ROG Zephyrus': [
            ['G14 GA401',          'r9-5900hx', 'rtx3060', 'd14-wqhd-ips-165',  16, 'DDR4',    1000, 'Gen 3 NVMe', 76, 'Magnesium', 1.70, 119990, 80],
            ['G14 GA402',          'r9-6900hx', 'rtx3060', 'd14-wqhd-ips-165',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 76, 'Aluminum',  1.65, 139990, 80],
            ['G14 GA403',          'r9-8945hs', 'rtx4060', 'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 73, 'Aluminum',  1.50, 159990, 75],
            ['G16 GU603',          'ci9-13900h','rtx4060', 'd16-wqxga-ips-240', 16, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum',  1.85, 159990, 100],
            ['G16 GU605',          'cu7-155h',  'rtx4060', 'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum',  1.85, 169990, 100],
        ],

        // ── ROG Zephyrus G14 ──
        'ROG Zephyrus G14': [
            ['GA401',              'r9-5900hx', 'rtx3060', 'd14-wqhd-ips-165',  16, 'DDR4',    1000, 'Gen 3 NVMe', 76, 'Magnesium', 1.70, 119990, 80],
            ['GA402',              'r9-6900hx', 'rtx3060', 'd14-wqhd-ips-165',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 76, 'Aluminum',  1.65, 139990, 80],
            ['GA403',              'r9-8945hs', 'rtx4060', 'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 73, 'Aluminum',  1.50, 159990, 75],
        ],

        // ── ROG Zephyrus G16 ──
        'ROG Zephyrus G16': [
            ['GU603',              'ci9-13900h','rtx4060', 'd16-wqxga-ips-240', 16, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 159990, 100],
            ['GU605',              'cu7-155h',  'rtx4060', 'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 169990, 100],
            ['GU605MV',            'cu9-185h',  'rtx4060', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 189990, 100],
        ],

        // ── ROG Flow ──
        'ROG Flow': [
            ['X13 GV301',          'r9-5900hx', 'gtx1650', 'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 3 NVMe', 62, 'Magnesium', 1.30, 109990, 35],
            ['X13 GV302',          'r9-6900hx', 'rtx3050ti','d13-28k-oled-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 62, 'Magnesium', 1.30, 129990, 40],
            ['X16 GV601',          'ci9-12900h','rtx3060', 'd16-wqxga-ips-165', 16, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum',  2.10, 159990, 80],
            ['Z13 GZ301',          'ci9-12900h','rtx3050ti','d13-fhd-ips-60',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Magnesium', 1.18, 149990, 40],
        ],

        // ── ROG Flow X13 ──
        'ROG Flow X13': [
            ['GV301',              'r9-5900hx', 'gtx1650', 'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 3 NVMe', 62, 'Magnesium', 1.30, 109990, 35],
            ['GV302',              'r9-6900hx', 'rtx3050ti','d13-28k-oled-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 62, 'Magnesium', 1.30, 129990, 40],
        ],

        // ── ROG Flow X16 ──
        'ROG Flow X16': [
            ['GV601',              'ci9-12900h','rtx3060', 'd16-wqxga-ips-165', 16, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.10, 159990, 80],
            ['GV602',              'ci9-13900h','rtx4060', 'd16-wqxga-ips-240', 16, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.10, 179990, 100],
        ],

        // ── ROG Ally ──
        'ROG Ally': [
            ['RC71L',              'sdz1',      null,      'd7-fhd-ips-120',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 40, 'Plastic', 0.61, 44990,  0],
            ['RC71LZ',             'sdz1e',     null,      'd7-fhd-ips-120',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 40, 'Plastic', 0.61, 54990,  0],
            ['RC72LA',             'r7-8840hs', null,      'd7-fhd-ips-120',    16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 40, 'Plastic', 0.61, 64990,  0],
        ],
    };

    // Additional DISP entry for Zenbook Fold
    DISP['d17-fhd-oled-60'] = { sizeInches:17.3, resolutionLabel:'FHD (1080p)', panelType:'OLED', refreshRateHz:60 };

    // Store combined data for Part 3
    const ALL_PART2 = Object.assign({}, PART1_MODELS, PART2_MODELS);
    window._ASUSDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART2 };

})();

