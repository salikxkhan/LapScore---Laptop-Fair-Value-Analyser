/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Lenovo Laptop Database — Part 2
 * Yoga, ThinkPad Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._LENOVODB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── Yoga (umbrella) ──
        'Yoga': [
            ['Yoga 6 13ALC6',     'r5-5500u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 60, 'Mixed',    1.32, 69990,  0],
            ['Yoga 7 14IAL7',     'ci7-1255u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 89990,  0],
            ['Yoga 7 14IRL8',     'ci7-1355u', null,       'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 99990,  0],
            ['Yoga 9 14IRP8',     'ci7-1360p', null,       'd14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 134990, 0],
            ['Yoga 9 14IMH9',     'cu7-155h',  null,       'd14-4k-oled-60',    32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 149990, 0],
        ],

        // ── Yoga Slim ──
        'Yoga Slim': [
            ['Slim 6 14IAH8',     'ci5-13500h',null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.37, 74990,  0],
            ['Slim 7 14IMH9',     'cu7-155h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.28, 109990, 0],
            ['Slim 7x 14AHP9',    'sdxe',      null,       'd14-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 70, 'Aluminum', 1.28, 124990, 0],
            ['Slim 9i 14ITL5',    'ci7-1165g7',null,       'd14-4k-oled-60',    16, 'LPDDR4X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.25, 139990, 0],
        ],

        // ── Yoga Pro ──
        'Yoga Pro': [
            ['Pro 7 14ARH8',      'r7-7840hs', null,       'd14-wqxga-ips-120', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 73, 'Aluminum', 1.49, 99990,  0],
            ['Pro 7 14ASP9',      'r7-8845hs', null,       'd14-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 73, 'Aluminum', 1.49, 119990, 0],
            ['Pro 9i 14IRP8',     'ci9-13900h',null,       'd14-3k-oled-120',   32, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.56, 159990, 0],
            ['Pro 9i 16IRP8',     'ci9-13900h',null,       'd16-3k-oled-120',   32, 'LPDDR5',  1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.06, 179990, 0],
        ],

        // ── Yoga 2-in-1 ──
        'Yoga 2-in-1': [
            ['7 14IAL7',           'ci7-1255u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 89990,  0],
            ['7 14IRL8',           'ci7-1355u', null,       'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 99990,  0],
            ['9 14IRP8',           'ci7-1360p', null,       'd14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 134990, 0],
            ['9 14IMH9',           'cu7-155h',  null,       'd14-4k-oled-60',    32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 149990, 0],
        ],

        // ── Yoga Book ──
        'Yoga Book': [
            ['Yoga Book 9i 13IMU9','cu7-155u', null,       'd13-28k-oled-90',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 80, 'Aluminum', 1.34, 179990, 0],
            ['Yoga Book 9i 13IAU7','ci7-1255u',null,       'd13-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 80, 'Aluminum', 1.38, 164990, 0],
            ['Yoga Book 9i',       'ci7-1355u',null,       'd13-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 80, 'Aluminum', 1.38, 169990, 0],
        ],

        // ── Yoga C Series ──
        'Yoga C Series': [
            ['C630',               'sd7cg2',   null,       'd13-fhd-ips-60',    8,  'LPDDR4X', 256,  'Gen 3 NVMe', 48, 'Aluminum', 1.25, 64990,  0],
            ['C740',               'ci5-1035g1',null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.40, 72990,  0],
            ['C940',               'ci7-1065g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 3 NVMe', 60, 'Aluminum', 1.35, 109990, 0],
            ['C940-14',            'ci7-1065g7',null,      'd14-4k-oled-60',    16, 'LPDDR4X', 1000, 'Gen 3 NVMe', 60, 'Aluminum', 1.35, 129990, 0],
        ],

        // ── Yoga 6 ──
        'Yoga 6': [
            ['13ALC6',             'r5-5500u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 60, 'Mixed',    1.32, 69990,  0],
            ['13ABR8',             'r5-7530u',  null,       'd13-wuxga-ips-60',  8,  'DDR4',    512,  'Gen 3 NVMe', 59, 'Mixed',    1.35, 72990,  0],
            ['13IRL8',             'ci7-1355u', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 59, 'Mixed',    1.35, 79990,  0],
        ],

        // ── Yoga 7 ──
        'Yoga 7': [
            ['14IAL7',             'ci7-1255u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 89990,  0],
            ['14ARP8',             'r7-7840hs', null,       'd14-28k-oled-90',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 94990,  0],
            ['14IRL8',             'ci7-1355u', null,       'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 71, 'Aluminum', 1.42, 99990,  0],
            ['16IRL8',             'ci7-1360p', null,       'd16-wqxga-ips-120', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 71, 'Aluminum', 1.99, 104990, 0],
        ],

        // ── Yoga 9 ──
        'Yoga 9': [
            ['14ITL5',             'ci7-1165g7',null,       'd14-4k-oled-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.37, 119990, 0],
            ['14IAP7',             'ci7-1260p', null,       'd14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.37, 139990, 0],
            ['14IRP8',             'ci7-1360p', null,       'd14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 149990, 0],
            ['14IMH9',             'cu7-155h',  null,       'd14-4k-oled-60',    32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.40, 159990, 0],
        ],

        // ── ThinkPad (umbrella) ──
        'ThinkPad': [
            ['E14 Gen 4',         'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.59, 52990,  0],
            ['E14 Gen 5',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 56990,  0],
            ['E14 Gen 6',         'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 64990,  0],
            ['E16 Gen 1',         'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 54990,  0],
            ['L14 Gen 4',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 57, 'Plastic',  1.51, 59990,  0],
            ['L14 Gen 5',         'ci5-1345u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.51, 68990,  0],
            ['T14 Gen 4',         'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.41, 89990,  0],
            ['T14 Gen 5',         'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.41, 99990,  0],
            ['X13 Gen 4',         'ci7-1355u', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 109990, 0],
            ['X13 Gen 5',         'cu5-125u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 119990, 0],
        ],

        // ── ThinkPad E Series ──
        'ThinkPad E Series': [
            ['E14 Gen 3',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.64, 44990,  0],
            ['E14 Gen 4',         'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.59, 52990,  0],
            ['E14 Gen 5',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 56990,  0],
            ['E14 Gen 6',         'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 64990,  0],
            ['E15 Gen 4',         'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 51990,  0],
            ['E16 Gen 1',         'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 54990,  0],
        ],

        // ── ThinkPad L Series ──
        'ThinkPad L Series': [
            ['L13 Gen 3',         'ci5-1235u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 46, 'Mixed',    1.38, 62990,  0],
            ['L14 Gen 3',         'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 57, 'Mixed',    1.53, 59990,  0],
            ['L14 Gen 4',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 57, 'Mixed',    1.51, 64990,  0],
            ['L14 Gen 5',         'ci5-1345u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Mixed',    1.51, 72990,  0],
            ['L16 Gen 1',         'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Mixed',    1.79, 62990,  0],
        ],

        // ── ThinkPad T Series ──
        'ThinkPad T Series': [
            ['T14 Gen 3',         'ci5-1240p', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 52, 'Mixed',    1.43, 79990,  0],
            ['T14 Gen 4',         'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.41, 89990,  0],
            ['T14 Gen 5',         'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.41, 99990,  0],
            ['T16 Gen 2',         'ci7-1355u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.72, 99990,  0],
            ['T16 Gen 3',         'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 58, 'Mixed',    1.72, 109990, 0],
        ],

        // ── ThinkPad X Series ──
        'ThinkPad X Series': [
            ['X13 Gen 3',         'ci5-1240p', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 99990,  0],
            ['X13 Gen 4',         'ci7-1355u', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 109990, 0],
            ['X13 Gen 5',         'cu5-125u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 119990, 0],
            ['X12 Detachable Gen 2','ci7-1255u',null,      'd13-fhd-ips-60',    16, 'LPDDR5',  256,  'Gen 4 NVMe', 42, 'Mixed',    0.84, 129990, 0],
        ],

        // ── ThinkPad X1 ──
        'ThinkPad X1': [
            ['X1 Carbon Gen 9',   'ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.13, 129990, 0],
            ['X1 Carbon Gen 10',  'ci7-1260p', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.12, 139990, 0],
            ['X1 Carbon Gen 11',  'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.12, 149990, 0],
            ['X1 Carbon Gen 12',  'cu7-155u',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.08, 159990, 0],
            ['X1 Carbon Gen 13',  'cu7-258v',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 57, 'Carbon Fiber', 1.08, 179990, 0],
        ],

        // ── ThinkPad X1 Carbon ──
        'ThinkPad X1 Carbon': [
            ['Gen 8',              'ci7-10510u',null,      'd14-fhd-ips-60',    16, 'LPDDR3',  512,  'Gen 3 NVMe', 51, 'Carbon Fiber', 1.09, 119990, 0],
            ['Gen 9',              'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.13, 129990, 0],
            ['Gen 10',             'ci7-1260p', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.12, 139990, 0],
            ['Gen 11',             'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.12, 149990, 0],
            ['Gen 12',             'cu7-155u',  null,      'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 57, 'Carbon Fiber', 1.08, 159990, 0],
            ['Gen 13',             'cu7-258v',  null,      'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 57, 'Carbon Fiber', 1.08, 179990, 0],
        ],

        // ── ThinkPad X1 Yoga ──
        'ThinkPad X1 Yoga': [
            ['Gen 6',              'ci7-1165g7',null,      'd14-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 57, 'Aluminum', 1.39, 139990, 0],
            ['Gen 7',              'ci7-1260p', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Aluminum', 1.38, 149990, 0],
            ['Gen 8',              'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 57, 'Aluminum', 1.38, 159990, 0],
            ['Gen 9',              'cu7-155u',  null,      'd14-28k-oled-90',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 57, 'Aluminum', 1.36, 174990, 0],
        ],

        // ── ThinkPad P Series ──
        'ThinkPad P Series': [
            ['P14s Gen 3',         'ci7-1260p', 'mx550',   'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.44, 109990, 25],
            ['P14s Gen 4',         'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.44, 119990, 0],
            ['P16s Gen 2',         'ci7-1355u', null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.73, 114990, 0],
            ['P16s Gen 3',         'cu5-125h',  null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 58, 'Mixed',    1.73, 129990, 0],
            ['P16 Gen 2',          'ci7-13700hx','rtx4060','d16-wqxga-ips-165', 32, 'DDR5',    1000, 'Gen 4 NVMe', 94, 'Mixed',    2.78, 209990, 80],
        ],

        // ── ThinkPad Z Series ──
        'ThinkPad Z Series': [
            ['Z13 Gen 1',         'r5-6600h',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 51, 'Aluminum', 1.19, 99990,  0],
            ['Z13 Gen 2',         'r7-7840u',  null,       'd13-28k-oled-90',   32, 'LPDDR5X', 512,  'Gen 4 NVMe', 51, 'Aluminum', 1.19, 119990, 0],
            ['Z16 Gen 1',         'r7-6800h',  null,       'd16-wqxga-ips-120', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 72, 'Aluminum', 1.81, 119990, 0],
            ['Z16 Gen 2',         'r7-7840hs', null,       'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.81, 139990, 0],
        ],

        // ── ThinkPad X13 ──
        'ThinkPad X13': [
            ['Gen 3',              'ci5-1240p', null,      'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 99990,  0],
            ['Gen 4',              'ci7-1355u', null,      'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 109990, 0],
            ['Gen 5',              'cu5-125u',  null,      'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.19, 119990, 0],
        ],

        // ── ThinkPad E14 ──
        'ThinkPad E14': [
            ['Gen 3',              'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.64, 44990,  0],
            ['Gen 4',              'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.59, 52990,  0],
            ['Gen 5',              'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 56990,  0],
            ['Gen 6',              'cu5-125u',  null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.59, 64990,  0],
        ],

        // ── ThinkPad E16 ──
        'ThinkPad E16': [
            ['Gen 1',              'ci5-1335u', null,      'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 54990,  0],
            ['Gen 2',              'ci5-1345u', null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 59990,  0],
            ['Gen 3',              'cu5-125u',  null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic',  1.78, 64990,  0],
        ],
    };

    // Additional CPU needed for Yoga C Series
    CPU['ci7-1065g7'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'10th Gen', cpuSuffix:'G7', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' };
    CPU['ci7-10510u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'10th Gen', cpuSuffix:'U',  totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' };
    CPU['ci5-1345u']  = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'13th Gen', cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' };

    // Store combined data for Part 3
    const ALL_PART2 = Object.assign({}, PART1_MODELS, PART2_MODELS);
    window._LENOVODB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART2 };

})();

