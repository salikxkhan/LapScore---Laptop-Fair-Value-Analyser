/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Lenovo Laptop Database — Part 3
 * ThinkBook, Legion, LOQ, Slim Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 2
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._LENOVODB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5C. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART3_MODELS = {

        // ── ThinkBook (umbrella) ──
        'ThinkBook': [
            ['13x',                'ci7-1355u', null,      'd13-wuxga-ips-90',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.20, 84990,  0],
            ['14 G4',              'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Aluminum', 1.47, 54990,  0],
            ['14 G6',              'ci5-1335u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.47, 62990,  0],
            ['15 G4',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Aluminum', 1.73, 52990,  0],
            ['16 G6',              'ci7-1355u', null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.89, 72990,  0],
            ['Plus Gen 3',         'ci7-1260p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 99990,  0],
        ],

        // ── ThinkBook 13 ──
        'ThinkBook 13': [
            ['13s Gen 2',          'ci5-1135g7',null,      'd13-wuxga-ips-60',  8,  'LPDDR4X', 256,  'Gen 3 NVMe', 56, 'Aluminum', 1.26, 64990,  0],
            ['13s Gen 3',          'ci5-1240p', null,      'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.23, 74990,  0],
            ['13x',                'ci7-1355u', null,      'd13-wuxga-ips-90',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.20, 84990,  0],
        ],

        // ── ThinkBook 14 ──
        'ThinkBook 14': [
            ['14 G2',              'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Aluminum', 1.50, 49990,  0],
            ['14 G4',              'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Aluminum', 1.47, 54990,  0],
            ['14 G6',              'ci5-1335u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.47, 62990,  0],
            ['14 Gen 8',           'cu5-125u',  null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.47, 69990,  0],
        ],

        // ── ThinkBook 15 ──
        'ThinkBook 15': [
            ['15 G2',              'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Aluminum', 1.72, 47990,  0],
            ['15 G3',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Aluminum', 1.73, 51990,  0],
            ['15 G4',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Aluminum', 1.73, 56990,  0],
        ],

        // ── ThinkBook 16 ──
        'ThinkBook 16': [
            ['16 G4',              'ci5-1240p', null,      'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.89, 62990,  0],
            ['16 G5',              'ci7-1355u', null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.89, 69990,  0],
            ['16 G6',              'ci7-1365u', null,      'd16-wuxga-ips-120', 16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.89, 74990,  0],
        ],

        // ── ThinkBook Plus ──
        'ThinkBook Plus': [
            ['Gen 2',              'ci5-1135g7',null,      'd13-25k-oled-60',   16, 'LPDDR4X', 512,  'Gen 4 NVMe', 53, 'Aluminum', 1.40, 119990, 0],
            ['Gen 3',              'ci7-1260p', null,      'd14-3k-oled-120',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 139990, 0],
            ['Gen 4',              'cu7-155h',  null,      'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 63, 'Aluminum', 1.37, 159990, 0],
        ],

        // ── ThinkBook Yoga ──
        'ThinkBook Yoga': [
            ['14s',                'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 60, 'Aluminum', 1.55, 64990,  0],
            ['14s G3',             'ci5-1240p', null,      'd14-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 60, 'Aluminum', 1.55, 74990,  0],
            ['14 2-in-1',          'ci5-1335u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Aluminum', 1.55, 79990,  0],
        ],

        // ── Legion (umbrella) ──
        'Legion': [
            ['Legion 5 15ACH6',   'r5-5600h',  'rtx3060', 'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 3 NVMe', 60, 'Plastic',  2.40, 89990,  100],
            ['Legion 5 15ARH7',   'r7-6800h',  'rtx3060', 'd15-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.40, 99990,  100],
            ['Legion 5 16IRX9',   'ci7-14700hx','rtx4060','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.52, 129990, 115],
            ['Legion 7 16IRX9',   'ci9-14900hx','rtx4070','d16-wqxga-ips-165', 32, 'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.50, 179990, 140],
            ['Legion 9 16IRX8',   'ci9-13900hx','rtx4090','d16-32k-miniled-165',32,'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.56, 349990, 175],
        ],

        // ── Legion 5 ──
        'Legion 5': [
            ['15ACH6',             'r5-5600h',  'rtx3060', 'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 3 NVMe', 60, 'Plastic',  2.40, 89990,  100],
            ['15ARH7',             'r7-6800h',  'rtx3060', 'd15-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.40, 99990,  100],
            ['15IRX9',             'ci7-14700hx','rtx4060','d15-wqhd-ips-165',  16, 'DDR5',    512,  'Gen 4 NVMe', 80, 'Plastic',  2.40, 119990, 115],
            ['16IRX9',             'ci7-14700hx','rtx4060','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.52, 129990, 115],
        ],

        // ── Legion 7 ──
        'Legion 7': [
            ['16ACHg6',            'r9-5900hx', 'rtx3080', 'd16-wqxga-ips-165', 32, 'DDR4',    1000, 'Gen 3 NVMe', 80, 'Aluminum', 2.50, 199990, 150],
            ['16IRX8',             'ci9-13900hx','rtx4070','d16-wqxga-ips-165', 32, 'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.50, 179990, 140],
            ['16IRX9',             'ci9-14900hx','rtx4070','d16-wqxga-ips-165', 32, 'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.50, 189990, 140],
        ],

        // ── Legion 9 ──
        'Legion 9': [
            ['16IRX8',             'ci9-13900hx','rtx4090','d16-32k-miniled-165',32,'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.56, 349990, 175],
            ['16IAX9',             'ci9-14900hx','rtx4090','d16-32k-miniled-165',64,'DDR5',    2000, 'Gen 4 NVMe', 99, 'Aluminum', 2.56, 399990, 175],
        ],

        // ── Legion Slim ──
        'Legion Slim': [
            ['Slim 5 14APH8',     'r7-7840hs', 'rtx4050', 'd14-wqxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 73, 'Aluminum', 1.60, 119990, 60],
            ['Slim 5 16APH8',     'r7-7840hs', 'rtx4060', 'd16-wqxga-ips-165', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 84, 'Aluminum', 2.00, 139990, 75],
            ['Slim 5 16IRH8',     'ci7-13700h','rtx4060', 'd16-wqxga-ips-165', 16, 'DDR5',    512,  'Gen 4 NVMe', 80, 'Aluminum', 2.10, 134990, 75],
            ['Slim 7 16IRH8',     'ci9-13900h','rtx4070', 'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 80, 'Aluminum', 1.98, 179990, 100],
        ],

        // ── Legion Pro ──
        'Legion Pro': [
            ['Pro 5 16ARX8',      'r9-7945hx', 'rtx4060', 'd16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Aluminum', 2.48, 159990, 140],
            ['Pro 5 16IRX8',      'ci7-13700hx','rtx4060','d16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Aluminum', 2.48, 149990, 140],
            ['Pro 5 16IRX9',      'ci7-14700hx','rtx4070','d16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.50, 179990, 140],
            ['Pro 7 16IRX8',      'ci9-13900hx','rtx4080','d16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.63, 249990, 150],
        ],

        // ── Legion Go ──
        'Legion Go': [
            ['8APU1',              'sdz1e',     null,      'd8-wuxga-ips-144',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 49, 'Plastic',  0.85, 74990,  0],
            ['8ASP2',              'sdz1e',     null,      'd8-wuxga-ips-144',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 49, 'Plastic',  0.73, 79990,  0],
        ],

        // ── LOQ (umbrella) ──
        'LOQ': [
            ['LOQ 15IRX9',         'ci5-13420h','rtx4050', 'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 69990,  75],
            ['LOQ 15ARP9',         'r7-7840hs', 'rtx4050', 'd15-fhd-ips-144',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 74990,  75],
            ['LOQ 15AHP9',         'r7-8845hs', 'rtx4060', 'd15-fhd-ips-144',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 84990,  95],
            ['LOQ 16IRX9',         'ci7-14700hx','rtx4060','d16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.58, 99990,  95],
            ['LOQ 16AHP9',         'r7-8845hs', 'rtx4060', 'd16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.58, 94990,  95],
        ],

        // ── LOQ 15 ──
        'LOQ 15': [
            ['15IRX9',             'ci5-13420h','rtx4050', 'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 69990,  75],
            ['15ARP9',             'r7-7840hs', 'rtx4050', 'd15-fhd-ips-144',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 74990,  75],
            ['15AHP9',             'r7-8845hs', 'rtx4060', 'd15-fhd-ips-144',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 84990,  95],
        ],

        // ── LOQ 16 ──
        'LOQ 16': [
            ['16IRX9',             'ci7-14700hx','rtx4060','d16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.58, 99990,  95],
            ['16AHP9',             'r7-8845hs', 'rtx4060', 'd16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.58, 94990,  95],
            ['16IRH8',             'ci5-13500h','rtx4050', 'd16-wuxga-ips-165', 16, 'DDR5',    512,  'Gen 4 NVMe', 80, 'Plastic',  2.58, 84990,  75],
        ],

        // ── LOQ Gaming ──
        'LOQ Gaming': [
            ['15IRX9',             'ci5-13420h','rtx4050', 'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 69990,  75],
            ['15ARP9',             'r7-7840hs', 'rtx4050', 'd15-fhd-ips-144',  16, 'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.38, 74990,  75],
            ['16IRX9',             'ci7-14700hx','rtx4060','d16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 80, 'Plastic',  2.58, 99990,  95],
        ],

        // ── Slim (umbrella) ──
        'Slim': [
            ['Slim 3 14',          'r5-7530u',  null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 47, 'Plastic',  1.37, 39990,  0],
            ['Slim 3 15',          'r5-7530u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 47, 'Plastic',  1.62, 41990,  0],
            ['Slim 5 14',          'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 64990,  0],
            ['Slim 7 14',          'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.28, 109990, 0],
        ],

        // ── Slim 3 ──
        'Slim 3': [
            ['14AMN8',             'r5-7520u',  null,      'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 47, 'Plastic',  1.37, 39990,  0],
            ['15AMN8',             'r5-7520u',  null,      'd15-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 47, 'Plastic',  1.62, 41990,  0],
            ['15IRH8',             'ci5-13420h',null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 47, 'Plastic',  1.62, 44990,  0],
        ],

        // ── Slim 5 ──
        'Slim 5': [
            ['14IRL8',             'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 64990,  0],
            ['14IRU9',             'cu5-125u',  null,      'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 69990,  0],
            ['15ARP10',            'rai7-350',  null,      'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.60, 72990,  0],
            ['15IRH9',             'cu5-125h',  null,      'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.60, 67990,  0],
        ],

        // ── Slim 7 ──
        'Slim 7': [
            ['14IMH9',             'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.28, 109990, 0],
            ['14AHP9',             'r7-8845hs', null,      'd14-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.28, 104990, 0],
        ],

        // ── Slim Pro ──
        'Slim Pro': [
            ['7 14ARH7',          'r7-6800u',  null,       'd14-wqxga-ips-120', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 89990,  0],
            ['7 14APH8',          'r7-7840hs', null,       'd14-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 73, 'Aluminum', 1.45, 99990,  0],
            ['9 14IRP8',          'ci9-13900h',null,       'd14-3k-oled-120',   32, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.49, 139990, 0],
        ],
    };

    // Store combined data for Part 4
    const ALL_PART3 = Object.assign({}, PREV_MODELS, PART3_MODELS);
    window._LENOVODB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART3 };

})();

