/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Dell Laptop Database — Part 2
 * XPS, G Series, Alienware, Latitude, Precision, Dell Pro, Vostro,
 * Chromebook, Studio, Adamo + Database Builder
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._DELLDB_PART1;
    delete window._DELLDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── XPS ──
        'XPS': [
            ['XPS 13 9300',  'ci5-1035g1',null,       'd13-fhdp-ips-60',   8,  'LPDDR4X', 256,  'Gen 3 NVMe', 52, 'Aluminum', 1.20, 89990,  0],
            ['XPS 13 9310',  'ci7-1165g7',null,       'd13-fhdp-ips-60',   16, 'LPDDR4X', 512,  'Gen 4 NVMe', 52, 'Aluminum', 1.20, 104990, 0],
            ['XPS 13 9320',  'ci7-1260p', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 51, 'Aluminum', 1.17, 109990, 0],
            ['XPS 13 9340',  'cu7-155h',  null,       'd13-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.17, 119990, 0],
            ['XPS 13 9350',  'cu7-258v',  null,       'd13-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.17, 134990, 0],
            ['XPS 14 9440',  'cu7-155h',  null,       'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 69, 'Aluminum', 1.57, 139990, 0],
            ['XPS 15 9500',  'ci7-10750h','gtx1650ti','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Aluminum', 1.83, 129990, 50],
            ['XPS 15 9510',  'ci7-11800h','rtx3050ti','d15-fhd-oled-60',   16, 'DDR4',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 139990, 45],
            ['XPS 15 9520',  'ci7-12700h','rtx3050ti','d15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 149990, 45],
            ['XPS 15 9530',  'ci7-13700h','rtx4050',  'd15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 159990, 55],
            ['XPS 16 9640',  'cu7-155h',  'rtx4060',  'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.05, 189990, 60],
            ['XPS 17 9730',  'ci7-13700h','rtx4070',  'd17-fhd-ips-60',    32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.44, 219990, 75],
        ],

        // ── XPS 13 ──
        'XPS 13': [
            ['9300',         'ci5-1035g1',null,       'd13-fhdp-ips-60',   8,  'LPDDR4X', 256,  'Gen 3 NVMe', 52, 'Aluminum', 1.20, 89990,  0],
            ['9310',         'ci7-1165g7',null,       'd13-fhdp-ips-60',   16, 'LPDDR4X', 512,  'Gen 4 NVMe', 52, 'Aluminum', 1.20, 104990, 0],
            ['9320',         'ci7-1260p', null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 51, 'Aluminum', 1.17, 109990, 0],
            ['9340',         'cu7-155h',  null,       'd13-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.17, 119990, 0],
            ['9350',         'cu7-258v',  null,       'd13-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.17, 134990, 0],
        ],

        // ── XPS 14 ──
        'XPS 14': [
            ['9440',         'cu7-155h',  null,       'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 69, 'Aluminum', 1.57, 139990, 0],
            ['9450',         'cu7-255h',  'rtx4050',  'd14-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 69, 'Aluminum', 1.57, 169990, 55],
        ],

        // ── XPS 15 ──
        'XPS 15': [
            ['9500',         'ci7-10750h','gtx1650ti','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Aluminum', 1.83, 129990, 50],
            ['9510',         'ci7-11800h','rtx3050ti','d15-fhd-oled-60',   16, 'DDR4',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 139990, 45],
            ['9520',         'ci7-12700h','rtx3050ti','d15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 149990, 45],
            ['9530',         'ci7-13700h','rtx4050',  'd15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.86, 159990, 55],
        ],

        // ── XPS 16 ──
        'XPS 16': [
            ['9640',         'cu7-155h',  'rtx4060',  'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.05, 189990, 60],
            ['9650',         'cu7-255h',  'rtx4070',  'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 99, 'Aluminum', 2.05, 209990, 75],
        ],

        // ── XPS 17 ──
        'XPS 17': [
            ['9700',         'ci7-10750h','gtx1650ti','d17-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 97, 'Aluminum', 2.51, 149990, 50],
            ['9710',         'ci7-11800h','rtx3060',  'd17-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 97, 'Aluminum', 2.51, 169990, 70],
            ['9720',         'ci7-12700h','rtx3060',  'd17-fhd-ips-60',    32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.44, 189990, 75],
            ['9730',         'ci7-13700h','rtx4070',  'd17-fhd-ips-60',    32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.44, 219990, 75],
        ],

        // ── G Series ──
        'G Series': [
            ['G3 3579',      'ci5-8300h', 'gtx1050ti','d15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic',  2.53, 59990,  50],
            ['G5 5590',      'ci7-9750h', 'gtx1660ti','d15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 60, 'Plastic',  2.68, 79990,  80],
            ['G15 5510',     'ci5-10300h','rtx3050',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic',  2.40, 64990,  60],
            ['G15 5511',     'ci5-11400h','rtx3050',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.40, 69990,  60],
            ['G15 5520',     'ci5-12500h','rtx3050',  'd15-fhd-ips-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.51, 74990,  60],
            ['G15 5530',     'ci7-13620h','rtx4050',  'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.52, 84990,  75],
            ['G16 7620',     'ci7-12700h','rtx3060',  'd16-qhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Mixed',    2.60, 94990,  95],
            ['G16 7630',     'ci7-13700h','rtx4060',  'd16-qhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 86, 'Mixed',    2.60, 109990, 100],
        ],

        // ── G15 ──
        'G15': [
            ['5510',         'ci5-10300h','rtx3050',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic',  2.40, 64990,  60],
            ['5511',         'ci5-11400h','rtx3050',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.40, 69990,  60],
            ['5520',         'ci5-12500h','rtx3050',  'd15-fhd-ips-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.51, 74990,  60],
            ['5530',         'ci7-13620h','rtx4050',  'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Plastic',  2.52, 84990,  75],
        ],

        // ── G16 ──
        'G16': [
            ['7620',         'ci7-12700h','rtx3060',  'd16-qhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Mixed',    2.60, 94990,  95],
            ['7630',         'ci7-13700h','rtx4060',  'd16-qhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 86, 'Mixed',    2.60, 109990, 100],
        ],

        // ── Alienware ──
        'Alienware': [
            ['m15 R3',       'ci7-10750h','rtx2070',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Mixed',    2.11, 149990, 115],
            ['m15 R4',       'ci7-10875h','rtx3070',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Mixed',    2.11, 169990, 125],
            ['m15 R6',       'ci7-11800h','rtx3060',  'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 4 NVMe', 86, 'Mixed',    2.30, 139990, 110],
            ['m16 R1',       'ci7-12700h','rtx3070ti','d16-qhd-ips-240',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Mixed',    2.35, 179990, 130],
            ['m16 R2',       'ci7-13700hx','rtx4070', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Mixed',    2.40, 199990, 140],
            ['m18 R1',       'ci9-13900hx','rtx4080', 'd18-qhd-ips-165',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Mixed',    3.95, 269990, 150],
            ['m18 R2',       'ci9-14900hx','rtx4090', 'd18-qhd-ips-165',   64, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Mixed',    4.05, 349990, 175],
            ['x14 R1',       'ci7-12700h','rtx3060',  'd14-qhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 80, 'Aluminum', 1.84, 149990, 75],
            ['x14 R2',       'ci7-13700h','rtx4060',  'd14-qhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 80, 'Aluminum', 1.84, 169990, 80],
            ['x15 R1',       'ci7-11800h','rtx3070',  'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 4 NVMe', 87, 'Aluminum', 2.09, 169990, 110],
            ['x15 R2',       'ci7-12700h','rtx3080ti','d15-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 87, 'Aluminum', 2.09, 239990, 150],
            ['x16 R2',       'ci7-13700hx','rtx4070', 'd16-qhd-ips-240',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.35, 199990, 140],
        ],

        // ── Alienware Aurora ──
        'Alienware Aurora': [
            ['Aurora 16',    'cu9-275hx', 'rtx5070', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.65, 229990, 115],
            ['Aurora 16 AI', 'cu9-275hx', 'rtx5080', 'd16-qhd-ips-240',   32, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Aluminum', 2.75, 289990, 150],
        ],

        // ── Alienware m Series ──
        'Alienware m Series': [
            ['m15 R3',       'ci7-10750h','rtx2070',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Mixed',    2.11, 149990, 115],
            ['m15 R4',       'ci7-10875h','rtx3070',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 86, 'Mixed',    2.11, 169990, 125],
            ['m16 R1',       'ci7-12700h','rtx3070ti','d16-qhd-ips-240',   16, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Mixed',    2.35, 179990, 130],
            ['m16 R2',       'ci7-13700hx','rtx4070', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Mixed',    2.40, 199990, 140],
            ['m18 R1',       'ci9-13900hx','rtx4080', 'd18-qhd-ips-165',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Mixed',    3.95, 269990, 150],
            ['m18 R2',       'ci9-14900hx','rtx4090', 'd18-qhd-ips-165',   64, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Mixed',    4.05, 349990, 175],
        ],

        // ── Alienware x Series ──
        'Alienware x Series': [
            ['x14 R1',       'ci7-12700h','rtx3060',  'd14-qhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 80, 'Aluminum', 1.84, 149990, 75],
            ['x14 R2',       'ci7-13700h','rtx4060',  'd14-qhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 80, 'Aluminum', 1.84, 169990, 80],
            ['x15 R1',       'ci7-11800h','rtx3070',  'd15-fhd-ips-165',   16, 'DDR4',    512,  'Gen 4 NVMe', 87, 'Aluminum', 2.09, 169990, 110],
            ['x15 R2',       'ci7-12700h','rtx3080ti','d15-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 87, 'Aluminum', 2.09, 239990, 150],
            ['x16 R1',       'ci7-13700hx','rtx4060', 'd16-qhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Aluminum', 2.30, 179990, 100],
            ['x16 R2',       'ci7-13700hx','rtx4070', 'd16-qhd-ips-240',   16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.35, 199990, 140],
        ],

        // ── Alienware Area-51 ──
        'Alienware Area-51': [
            ['Area-51 16',   'cu9-275hx', 'rtx5090', 'd16-qhd-ips-240',   64, 'DDR5',    2000, 'Gen 4 NVMe', 96, 'Aluminum', 3.40, 399990, 175],
        ],

        // ── Alienware 16 ──
        'Alienware 16': [
            ['16 Area-51',   'cu9-275hx', 'rtx5090', 'd16-qhd-ips-240',   64, 'DDR5',    2000, 'Gen 4 NVMe', 96, 'Aluminum', 3.40, 399990, 175],
            ['16 Aurora',    'cu9-275hx', 'rtx5070', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.65, 229990, 115],
        ],

        // ── Latitude ──
        'Latitude': [
            ['3310',         'ci3-1005g1',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.49, 49990,  0],
            ['3410',         'ci5-10210u',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.65, 52990,  0],
            ['3420',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 54, 'Plastic',  1.52, 54990,  0],
            ['3440',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.52, 57990,  0],
            ['3510',         'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.79, 49990,  0],
            ['3520',         'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.79, 54990,  0],
            ['3540',         'ci5-1335u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.79, 57990,  0],
            ['5410',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 69990,  0],
            ['5420',         'ci5-1240p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 79990,  0],
            ['5440',         'ci5-1340p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 84990,  0],
            ['5510',         'ci5-1145g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 63, 'Aluminum', 1.58, 69990,  0],
            ['5520',         'ci5-1240p', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.58, 79990,  0],
            ['5540',         'ci5-1340p', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.58, 84990,  0],
            ['7410',         'ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.35, 89990,  0],
            ['7420',         'ci7-1260p', null,       'd14-fhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.35, 99990,  0],
            ['7440',         'ci7-1360p', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.37, 109990, 0],
            ['9440',         'cu7-155h',  null,       'd14-wuxga-ips-120', 32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.36, 149990, 0],
        ],

        // ── Latitude 3000 ──
        'Latitude 3000': [
            ['3310',         'ci3-1005g1',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.49, 49990,  0],
            ['3410',         'ci5-10210u',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.65, 52990,  0],
            ['3420',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 54, 'Plastic',  1.52, 54990,  0],
            ['3440',         'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.52, 57990,  0],
            ['3540',         'ci5-1335u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.79, 57990,  0],
        ],

        // ── Latitude 5000 ──
        'Latitude 5000': [
            ['5410',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 69990,  0],
            ['5420',         'ci5-1240p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 79990,  0],
            ['5430',         'ci5-1340p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 82990,  0],
            ['5440',         'ci5-1340p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.38, 84990,  0],
            ['5540',         'ci5-1340p', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.58, 84990,  0],
        ],

        // ── Latitude 7000 ──
        'Latitude 7000': [
            ['7410',         'ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.35, 89990,  0],
            ['7420',         'ci7-1260p', null,       'd14-fhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.35, 99990,  0],
            ['7430',         'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.37, 104990, 0],
            ['7440',         'ci7-1360p', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 63, 'Aluminum', 1.37, 109990, 0],
        ],

        // ── Latitude 9000 ──
        'Latitude 9000': [
            ['9410',         'ci7-10510u',null,       'd14-fhd-ips-60',    16, 'LPDDR3',  512,  'Gen 3 NVMe', 60, 'Aluminum', 1.36, 109990, 0],
            ['9420',         'ci7-1185g7',null,       'd14-qhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.35, 129990, 0],
            ['9430',         'ci7-1260p', null,       'd14-qhd-ips-60',    32, 'LPDDR5',  512,  'Gen 4 NVMe', 60, 'Aluminum', 1.29, 149990, 0],
            ['9440',         'cu7-155h',  null,       'd14-wuxga-ips-120', 32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.36, 169990, 0],
        ],

        // ── Latitude 2-in-1 ──
        'Latitude 2-in-1': [
            ['7390 2-in-1',  'ci5-8250u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 60, 'Aluminum', 1.38, 79990,  0],
            ['7400 2-in-1',  'ci7-8565u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 60, 'Aluminum', 1.36, 99990,  0],
            ['7410 2-in-1',  'ci7-1165g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 63, 'Aluminum', 1.53, 109990, 0],
            ['9420 2-in-1',  'ci7-1260p', null,       'd14-qhd-ips-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 60, 'Aluminum', 1.29, 139990, 0],
            ['9440 2-in-1',  'cu7-155h',  null,       'd14-wuxga-ips-120', 32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.36, 169990, 0],
        ],

        // ── Latitude Rugged ──
        'Latitude Rugged': [
            ['5420 Rugged',  'ci5-1135g7',null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Mixed',    2.16, 129990, 0],
            ['5430 Rugged',  'ci5-1240p', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    2.08, 139990, 0],
            ['7330 Rugged Extreme','ci5-1240p',null,   'd13-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    2.72, 179990, 0],
            ['7424 Rugged Extreme','ci7-8650u',null,   'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 64, 'Mixed',    3.40, 219990, 0],
        ],

        // ── Precision ──
        'Precision': [
            ['3540',         'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Plastic',  1.83, 74990,  0],
            ['3580',         'ci7-1355u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.66, 89990,  0],
            ['3581',         'ci7-13700h','rtx3050',  'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  2.09, 109990, 60],
            ['3480',         'ci7-1360p', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.39, 79990,  0],
            ['3481',         'ci7-1360p', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.39, 82990,  0],
            ['5680',         'ci7-13700h','rtxa2000', 'd16-wuxga-ips-60',  32, 'DDR5',    512,  'Gen 4 NVMe', 83, 'Aluminum', 1.91, 169990, 55],
            ['7680',         'ci7-13700h','rtxa3000', 'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.28, 219990, 95],
            ['7780',         'ci9-13900hx','rtxa4000','d17-fhd-ips-60',    64, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.80, 289990, 120],
        ],

        // ── Precision Mobile Workstation ──
        'Precision Mobile Workstation': [
            ['3540',         'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Plastic',  1.83, 74990,  0],
            ['3580',         'ci7-1355u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.66, 89990,  0],
            ['3581',         'ci7-13700h','rtx3050',  'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  2.09, 109990, 60],
            ['5680',         'ci7-13700h','rtxa2000', 'd16-wuxga-ips-60',  32, 'DDR5',    512,  'Gen 4 NVMe', 83, 'Aluminum', 1.91, 169990, 55],
            ['7560',         'ci7-11800h','rtxa2000', 'd15-fhd-ips-60',    32, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Aluminum', 1.96, 159990, 55],
            ['7670',         'ci7-12800h','rtxa3000', 'd16-wuxga-ips-60',  32, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.20, 199990, 95],
            ['7680',         'ci7-13700h','rtxa3000', 'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.28, 219990, 95],
            ['7780',         'ci9-13900hx','rtxa4000','d17-fhd-ips-60',    64, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.80, 289990, 120],
        ],

        // ── Precision 3000 ──
        'Precision 3000': [
            ['3540',         'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Plastic',  1.83, 74990,  0],
            ['3550',         'ci5-10210u',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Plastic',  1.76, 79990,  0],
            ['3560',         'ci5-1135g7',null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.59, 84990,  0],
            ['3570',         'ci5-1235u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.59, 89990,  0],
            ['3580',         'ci7-1355u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.66, 89990,  0],
        ],

        // ── Precision 5000 ──
        'Precision 5000': [
            ['5540',         'ci7-9750h', 'qp2000',   'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 97, 'Aluminum', 1.78, 139990, 60],
            ['5550',         'ci7-10750h','qp2000',   'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 97, 'Aluminum', 1.85, 149990, 60],
            ['5560',         'ci7-11800h','rtxa2000', 'd15-fhd-oled-60',   32, 'DDR4',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.85, 169990, 55],
            ['5570',         'ci7-12700h','rtxa2000', 'd15-fhd-ips-60',    32, 'DDR5',    512,  'Gen 4 NVMe', 86, 'Aluminum', 1.84, 179990, 55],
        ],

        // ── Precision 7000 ──
        'Precision 7000': [
            ['7540',         'xw-2286m',  'qp2000',   'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 97, 'Aluminum', 2.56, 179990, 60],
            ['7550',         'ci7-10750h','rtxa2000', 'd15-fhd-ips-60',    32, 'DDR4',    1000, 'Gen 3 NVMe', 95, 'Aluminum', 2.30, 189990, 55],
            ['7560',         'ci7-11800h','rtxa2000', 'd15-fhd-ips-60',    32, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Aluminum', 1.96, 159990, 55],
            ['7670',         'ci7-12800h','rtxa3000', 'd16-wuxga-ips-60',  32, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.20, 199990, 95],
            ['7680',         'ci7-13700h','rtxa3000', 'd16-wuxga-ips-120', 32, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.28, 219990, 95],
            ['7780',         'ci9-13900hx','rtxa4000','d17-fhd-ips-60',    64, 'DDR5',    1000, 'Gen 4 NVMe', 93, 'Aluminum', 2.80, 289990, 120],
        ],

        // ── Precision 9000 ──
        'Precision 9000': [
            ['7730',         'ci7-8750h', 'qp2000',   'd17-fhd-ips-60',    32, 'DDR4',    1000, 'Gen 3 NVMe', 97, 'Aluminum', 2.93, 199990, 60],
            ['7740',         'ci9-9980hk','rtxa3000', 'd17-fhd-ips-60',    64, 'DDR4',    1000, 'Gen 3 NVMe', 97, 'Aluminum', 2.93, 249990, 80],
            ['7750',         'ci9-10885h','rtxa4000', 'd17-fhd-ips-60',    64, 'DDR4',    1000, 'Gen 3 NVMe', 97, 'Aluminum', 2.93, 299990, 100],
        ],

        // ── Dell Pro ──
        'Dell Pro': [
            ['13 Plus PB13250','cu5-125u',null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 57, 'Aluminum', 1.24, 79990,  0],
            ['13 Plus PB13255','r5-230',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 57, 'Aluminum', 1.24, 74990,  0],
            ['14 PC14250',   'cu5-125u',  null,       'd14-wuxga-ips-60',  8,  'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.40, 69990,  0],
            ['14 PC14255',   'r5-230',    null,       'd14-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.40, 64990,  0],
            ['14 Plus PB14250','cu5-125h',null,       'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.44, 89990,  0],
            ['14 Plus PB14255','r5-7640hs',null,      'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Aluminum', 1.44, 84990,  0],
            ['14 Premium PA14250','cu7-155h',null,     'd14-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.37, 119990, 0],
            ['16 PC16250',   'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Mixed',    1.85, 74990,  0],
            ['16 PC16255',   'r5-230',    null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Mixed',    1.85, 69990,  0],
            ['16 Plus PB16250','cu7-155h',null,       'd16-wuxga-ips-120', 16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.82, 99990,  0],
            ['16 Plus PB16255','r7-7840hs',null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 72, 'Aluminum', 1.82, 94990,  0],
        ],

        // ── Dell Pro 3 ──
        'Dell Pro 3': [
            ['13',           'ci5-1335u', null,       'd13-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.29, 54990,  0],
            ['14',           'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.48, 52990,  0],
            ['16',           'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.87, 57990,  0],
        ],

        // ── Dell Pro 5 ──
        'Dell Pro 5': [
            ['13 Plus',      'cu5-125u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 57, 'Aluminum', 1.24, 79990,  0],
            ['14 Plus',      'cu5-125h',  null,       'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.44, 89990,  0],
            ['16 Plus',      'cu7-155h',  null,       'd16-wuxga-ips-120', 16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.82, 99990,  0],
        ],

        // ── Dell Pro 7 ──
        'Dell Pro 7': [
            ['14 Premium',   'cu7-155h',  null,       'd14-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.37, 119990, 0],
            ['16 Premium',   'cu9-185h',  null,       'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.82, 149990, 0],
        ],

        // ── Dell Pro Max ──
        'Dell Pro Max': [
            ['14',           'ci7-13700h','rtx4050',  'd14-wuxga-ips-120', 16, 'DDR5',    512,  'Gen 4 NVMe', 72, 'Aluminum', 1.85, 129990, 60],
            ['16',           'ci7-13700h','rtx4060',  'd16-wuxga-ips-120', 16, 'DDR5',    1000, 'Gen 4 NVMe', 86, 'Aluminum', 2.30, 149990, 80],
            ['18',           'ci9-13900hx','rtx4070', 'd18-qhd-ips-165',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 3.20, 199990, 120],
        ],

        // ── Dell Pro Max Plus ──
        'Dell Pro Max Plus': [
            ['16 Plus',      'ci9-13950hx','rtx4080', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.75, 249990, 140],
            ['18 Plus',      'ci9-14900hx','rtx4080', 'd18-qhd-ips-165',   64, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Aluminum', 3.45, 299990, 150],
        ],

        // ── Dell Pro Max Premium ──
        'Dell Pro Max Premium': [
            ['16 Premium',   'ci9-14900hx','rtx4090', 'd16-qhd-ips-240',   64, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Aluminum', 3.10, 349990, 175],
            ['18 Premium',   'ci9-14900hx','rtx4090', 'd18-qhd-ips-165',   64, 'DDR5',    2000, 'Gen 4 NVMe', 97, 'Aluminum', 3.65, 399990, 175],
        ],

        // ── Vostro ──
        'Vostro': [
            ['13 5390',      'ci5-8265u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Aluminum', 1.36, 54990,  0],
            ['14 3400',      'ci3-1115g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.58, 34990,  0],
            ['14 5410',      'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.42, 54990,  0],
            ['15 3510',      'ci3-1115g4',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.80, 32990,  0],
            ['15 5510',      'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.66, 52990,  0],
            ['16 5620',      'ci5-1240p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.86, 62990,  0],
        ],

        // ── Vostro 3000 ──
        'Vostro 3000': [
            ['3400',         'ci3-1115g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.58, 34990,  0],
            ['3420',         'ci3-1215u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic',  1.48, 37990,  0],
            ['3510',         'ci3-1115g4',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.80, 32990,  0],
            ['3520',         'ci3-1215u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic',  1.68, 35990,  0],
        ],

        // ── Vostro 5000 ──
        'Vostro 5000': [
            ['5390',         'ci5-8265u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Aluminum', 1.36, 54990,  0],
            ['5410',         'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.42, 54990,  0],
            ['5490',         'ci5-10210u',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Mixed',    1.49, 52990,  0],
            ['5510',         'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.66, 52990,  0],
            ['5620',         'ci5-1240p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.86, 62990,  0],
        ],

        // ── Vostro 7000 ──
        'Vostro 7000': [
            ['13 7390',      'ci7-8565u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Aluminum', 1.36, 72990,  0],
            ['14 7400',      'ci7-1165g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.36, 79990,  0],
            ['15 7500',      'ci7-1165g7','gtx1660ti','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.59, 89990,  80],
        ],

        // ── Chromebook ──
        'Chromebook': [
            ['Chromebook 11 3100','cn4020',null,      'd11-hd-ips-60',     4,  'DDR4',    32,   'eMMC',       42, 'Plastic',  1.29, 19990,  0],
            ['Chromebook 11 3100 2-in-1','cn4020',null,'d11-hd-ips-60',    4,  'DDR4',    32,   'eMMC',       42, 'Plastic',  1.36, 24990,  0],
            ['Chromebook 14 3400','cn4000',null,      'd14-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.52, 22990,  0],
            ['Chromebook 14 3420','pn200', null,      'd14-fhd-ips-60',    4,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.52, 24990,  0],
        ],

        // ── Chromebook 3000 ──
        'Chromebook 3000': [
            ['3100',         'cn4020',    null,       'd11-hd-ips-60',     4,  'DDR4',    32,   'eMMC',       42, 'Plastic',  1.29, 19990,  0],
            ['3110',         'cn4020',    null,       'd11-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.31, 21990,  0],
            ['3400',         'cn4000',    null,       'd14-hd-ips-60',     4,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.52, 22990,  0],
            ['3410',         'pn200',     null,       'd14-fhd-ips-60',    8,  'DDR4',    64,   'eMMC',       42, 'Plastic',  1.52, 27990,  0],
        ],

        // ── Studio ──
        'Studio': [
            ['Studio 15',   'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 56, 'Plastic',  2.20, 54990,  0],
            ['Studio 15z',  'ci7-8565u', null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 56, 'Aluminum', 2.05, 64990,  0],
            ['Studio XPS 13','ci7-8565u',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 52, 'Aluminum', 1.21, 79990,  0],
        ],

        // ── Adamo ──
        'Adamo': [
            ['Adamo 13',    'ci5-7200u', null,       'd13-fhd-ips-60',    4,  'DDR4',    128,  'SATA SSD',   40, 'Aluminum', 1.44, 69990,  0],
            ['Adamo XPS',   'ci7-7500u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'SATA SSD',   40, 'Aluminum', 1.44, 89990,  0],
        ],
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 6. MERGE ALL MODELS
    // ═══════════════════════════════════════════════════════════════════════════
    const ALL_MODELS = Object.assign({}, PART1_MODELS, PART2_MODELS);

    // Add missing CPU variant used in Latitude 9000
    CPU['ci5-1145g7'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i5', cpuGeneration:'11th Gen', cpuSuffix:'G7', totalCores:4, totalThreads:8, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' };
    CPU['ci7-1185g7'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'11th Gen', cpuSuffix:'G7', totalCores:4, totalThreads:8, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' };

    // GPU variant used in XPS 15 9500 / 9700
    DGPU['gtx1650ti'] = { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX', gpuModel:'GTX 1650 Ti', vramGb:4, vramType:'GDDR6' };

    // ═══════════════════════════════════════════════════════════════════════════
    // 7. DATABASE BUILDER
    // ═══════════════════════════════════════════════════════════════════════════

    function buildDatabase() {
        const brand = {
            id: 'brand-dell',
            brandId: 'brand-dell',
            brandName: 'Dell',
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
            const id = 'dell-cpu-' + cpuIdx;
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
                const id = 'dell-gpu-' + gpuIdx;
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
            const id = 'dell-gpu-' + gpuIdx;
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
            const id = 'dell-disp-' + displayIdx;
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
            familyIdx++;
            const familyId = 'dell-fam-' + familyIdx;
            const category = FAMILY_CATEGORIES[familyName] || 'Other';

            families[familyId] = {
                id: familyId,
                familyId: familyId,
                brandId: 'brand-dell',
                familyName: familyName,
                category: category,
                isActive: true,
                sortOrder: familyIdx,
            };

            const modelList = ALL_MODELS[familyName];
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
                var modelId = 'dell-mod-' + modelIdx;

                configIdx++;
                var configId = 'dell-cfg-' + configIdx;

                var cpuId = resolveCpu(cpuKey);
                var gpuId = resolveGpu(dgpuKey, cpuKey);
                var displayId = resolveDisplay(dispKey);

                var hasProData = (CPU[cpuKey].totalCores > 0 && CPU[cpuKey].tdpWatts > 0);

                models[modelId] = {
                    id: modelId,
                    modelId: modelId,
                    familyId: familyId,
                    brandId: 'brand-dell',
                    modelNumber: modelNumber,
                    displayName: 'Dell ' + familyName + ' ' + modelNumber,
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
                    brandName: 'Dell',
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
        '%c[LapScore DB] Dell Database Loaded',
        'color:#007DB8;font-weight:bold;font-size:12px;',
        '\n  Families: ' + db.metadata.familyCount,
        '\n  Models:   ' + db.metadata.modelCount,
        '\n  Configs:  ' + db.metadata.configurationCount,
        '\n  CPUs:     ' + db.metadata.cpuCount,
        '\n  GPUs:     ' + db.metadata.gpuCount,
        '\n  Displays: ' + db.metadata.displayCount,
        '\n  Lookups:  ' + db.metadata.lookupCount
    );

})();

