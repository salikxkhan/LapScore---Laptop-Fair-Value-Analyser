/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 2
 * Swift, Swift Go, Swift Edge, Swift X, Swift Air, Swift Spin, Swift Pro Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._ACERDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── Swift (umbrella) ──
        'Swift': [
            ['SF314',              'ci7-1260p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.20, 79990,  0],
            ['SF313',              'ci7-1165g7',null,      'd13-fhd-ips-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.19, 74990,  0],
            ['SF514',              'ci7-1260p', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Magnesium', 1.05, 89990,  0],
            ['SF714',              'ci7-1355u', null,      'd14-28k-oled-90',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 65, 'Magnesium', 0.98, 104990, 0],
        ],

        // ── Swift Go ──
        'Swift Go': [
            ['SFG14',              'cu5-125h',  null,      'd14-28k-oled-90',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.25, 64990,  0],
            ['SFG16',              'cu7-155h',  null,      'd16-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.60, 79990,  0],
            ['SFG14-72',           'cu7-258v',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.25, 89990,  0],
        ],

        // ── Swift Edge ──
        'Swift Edge': [
            ['SFE14',              'r5-7640u',  null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Aluminum', 1.17, 74990,  0],
            ['SFE16',              'r7-7840u',  null,      'd16-28k-oled-120',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 54, 'Aluminum', 1.23, 84990,  0],
            ['SFA16',              'r7-8845hs', null,      'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.30, 94990,  0],
        ],

        // ── Swift X ──
        'Swift X': [
            ['SFX14',              'ci5-12500h','rtx3050', 'd14-wuxga-ips-120', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 59, 'Aluminum', 1.40, 84990,  40],
            ['SFX16',              'ci7-13700h','rtx4050', 'd16-wuxga-ips-165', 16, 'LPDDR5',  512,  'Gen 4 NVMe', 59, 'Aluminum', 1.70, 99990,  60],
            ['SFX14-51G',          'ci5-11300h','rtx3050ti','d14-fhd-ips-60',   16, 'DDR4',    512,  'Gen 4 NVMe', 59, 'Aluminum', 1.39, 79990,  40],
        ],

        // ── Swift Air ──
        'Swift Air': [
            ['SF14',               'ci5-1335u', null,      'd14-wuxga-ips-60',  8,  'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.25, 54990,  0],
            ['SF16',               'ci7-1355u', null,      'd16-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 65, 'Aluminum', 1.60, 64990,  0],
        ],

        // ── Swift Spin ──
        'Swift Spin': [
            ['Spin 3',             'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.50, 52990,  0],
            ['Spin 5',             'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.20, 79990,  0],
            ['Spin 14',            'cu7-155h',  null,      'd14-wuxga-ips-120', 16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 65, 'Aluminum', 1.30, 99990,  0],
        ],

        // ── Swift Pro ──
        'Swift Pro': [
            ['SF314',              'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.24, 99990,  0],
            ['SF514',              'cu7-258v',  null,      'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Magnesium', 1.05, 129990, 0],
        ],
    };

    // Store combined data for Part 3
    const ALL_PART2 = Object.assign({}, PART1_MODELS, PART2_MODELS);
    window._ACERDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART2 };

})();

