/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ASUS Laptop Database — Part 3
 * TUF Gaming, ExpertBook, ProArt Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 2
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ASUSDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5C. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART3_MODELS = {

        // ── TUF Gaming (umbrella) ──
        'TUF Gaming': [
            ['A15 FA506',          'r7-5800h',  'rtx3050', 'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 90, 'Plastic', 2.30, 79990,  80],
            ['A15 FA507',          'r7-7735hs', 'rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 99990,  85],
            ['A16 FA607',          'r7-7735hs', 'rtx4060', 'd16-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 109990, 100],
            ['F15 FX507',          'ci7-12700h','rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 99990,  80],
            ['F16 FX607',          'ci7-13700h','rtx4060', 'd16-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.27, 119990, 100],
            ['F17 FX707',          'ci7-13700h','rtx4070', 'd17-fhd-ips-144',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.60, 149990, 115],
        ],

        // ── TUF Gaming A15 ──
        'TUF Gaming A15': [
            ['FA506',              'r7-5800h',  'rtx3050', 'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 90, 'Plastic', 2.30, 79990,  80],
            ['FA507',              'r7-7735hs', 'rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 99990,  85],
            ['FA550',              'r7-8845hs', 'rtx4060', 'd15-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.20, 114990, 100],
        ],

        // ── TUF Gaming A16 ──
        'TUF Gaming A16': [
            ['FA607',              'r7-7735hs', 'rtx4060', 'd16-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 109990, 100],
            ['FA608',              'r7-8845hs', 'rtx4070', 'd16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.20, 139990, 115],
            ['FA617',              'r9-7945hx', 'rtx4070', 'd16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.30, 159990, 115],
        ],

        // ── TUF Gaming F15 ──
        'TUF Gaming F15': [
            ['FX506',              'ci5-11400h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.30, 69990,  75],
            ['FX507',              'ci7-12700h','rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 99990,  80],
            ['FX507Z',             'ci7-12700h','rtx3060', 'd15-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.20, 109990, 100],
        ],

        // ── TUF Gaming F16 ──
        'TUF Gaming F16': [
            ['FX607',              'ci7-13700h','rtx4060', 'd16-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.27, 119990, 100],
            ['FX608',              'ci7-14700hx','rtx4070','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.27, 149990, 115],
        ],

        // ── TUF Gaming F17 ──
        'TUF Gaming F17': [
            ['FX706',              'ci5-11400h','rtx3050', 'd17-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.60, 74990,  75],
            ['FX707',              'ci7-13700h','rtx4070', 'd17-fhd-ips-144',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.60, 149990, 115],
        ],

        // ── ExpertBook (umbrella) ──
        'ExpertBook': [
            ['B1402',              'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.45, 49990,  0],
            ['B1502',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.69, 47990,  0],
            ['B3402',              'ci5-1240p', null,      'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Mixed',   1.44, 74990,  0],
            ['B5402',              'ci7-1260p', null,      'd14-28k-oled-60',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Magnesium',1.15, 109990, 0],
            ['B5602',              'ci7-1260p', null,      'd16-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Magnesium',1.45, 114990, 0],
        ],

        // ── ExpertBook B Series ──
        'ExpertBook B Series': [
            ['B1 B1502',           'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.69, 47990,  0],
            ['B3 B3404',           'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Mixed',   1.44, 79990,  0],
            ['B5 B5404',           'cu5-125u',  null,      'd14-28k-oled-60',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 63, 'Magnesium',1.15, 119990, 0],
            ['B9 B9403',           'cu7-155u',  null,      'd14-28k-oled-60',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 63, 'Magnesium',0.88, 159990, 0],
        ],

        // ── ExpertBook P Series ──
        'ExpertBook P Series': [
            ['P1412',              'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 1.45, 39990,  0],
            ['P1512',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.69, 44990,  0],
            ['P1411',              'ci3-1315u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.45, 42990,  0],
            ['P5405',              'cu5-125h',  null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.44, 89990,  0],
        ],

        // ── ExpertBook P5 ──
        'ExpertBook P5': [
            ['P5405',              'cu5-125h',  null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.44, 89990,  0],
        ],

        // ── ExpertBook B1 ──
        'ExpertBook B1': [
            ['B1502',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.69, 47990,  0],
            ['B1503',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.69, 49990,  0],
        ],

        // ── ExpertBook B3 ──
        'ExpertBook B3': [
            ['B3402',              'ci5-1240p', null,      'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Mixed',   1.44, 74990,  0],
            ['B3404',              'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Mixed',   1.44, 79990,  0],
        ],

        // ── ExpertBook B5 ──
        'ExpertBook B5': [
            ['B5402',              'ci7-1260p', null,      'd14-28k-oled-60',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Magnesium',1.15, 109990, 0],
            ['B5404',              'cu5-125u',  null,      'd14-28k-oled-60',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 63, 'Magnesium',1.15, 119990, 0],
        ],

        // ── ExpertBook B9 ──
        'ExpertBook B9': [
            ['B9400',              'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 66, 'Magnesium',0.88, 119990, 0],
            ['B9402',              'ci7-1260p', null,      'd14-28k-oled-60',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 63, 'Magnesium',0.88, 139990, 0],
            ['B9403',              'cu7-155u',  null,      'd14-28k-oled-60',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 63, 'Magnesium',0.88, 159990, 0],
        ],

        // ── ProArt (umbrella) ──
        'ProArt': [
            ['P16 H7606',         'rai9-hx370','rtx4070', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 199990, 105],
            ['PX13 HN7306',       'rai9-hx370','rtx4060', 'd13-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 73, 'Aluminum', 1.38, 179990, 75],
            ['PZ13 HT5306',       'sdxe',      null,      'd13-28k-oled-60',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 70, 'Aluminum', 0.85, 129990, 0],
            ['Studiobook 16 H7604','ci9-13980hx','rtx4070','d16-3k-oled-120',  32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.40, 249990, 115],
        ],

        // ── ProArt Studiobook ──
        'ProArt Studiobook': [
            ['H5600',              'r9-5900hx', 'rtx3050', 'd16-4k-oled-60',    32, 'DDR4',    1000, 'Gen 3 NVMe', 63, 'Aluminum', 2.00, 149990, 60],
            ['H7600',              'ci9-12900h','rtx3060', 'd16-4k-oled-60',    32, 'LPDDR5',  1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.40, 209990, 75],
            ['H7604',              'ci9-13980hx','rtx4070','d16-3k-oled-120',   32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.40, 249990, 115],
        ],

        // ── ProArt P Series ──
        'ProArt P Series': [
            ['P16 H7606',         'rai9-hx370','rtx4070', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 199990, 105],
            ['P16 H7604',         'ci9-13980hx','rtx4070','d16-3k-oled-120',   32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.40, 249990, 115],
            ['PZ13',               'sdxe',      null,      'd13-28k-oled-60',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 70, 'Aluminum', 0.85, 129990, 0],
        ],

        // ── ProArt PX Series ──
        'ProArt PX Series': [
            ['PX13',               'rai9-hx370','rtx4060', 'd13-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 73, 'Aluminum', 1.38, 179990, 75],
            ['PX16',               'rai9-hx370','rtx4070', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 209990, 105],
        ],

        // ── ProArt P16 ──
        'ProArt P16': [
            ['H7606',              'rai9-hx370','rtx4070', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 90, 'Aluminum', 1.85, 199990, 105],
        ],
    };

    // Store combined data for Part 4
    const ALL_PART3 = Object.assign({}, PREV_MODELS, PART3_MODELS);
    window._ASUSDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART3 };

})();

