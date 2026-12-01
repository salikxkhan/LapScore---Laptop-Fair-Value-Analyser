/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 3
 * Nitro, Nitro 5, Nitro 16, Nitro 17, Nitro V, Nitro V 15, Nitro V 16 Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 2
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ACERDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5C. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART3_MODELS = {

        // ── Nitro (umbrella) ──
        'Nitro': [
            ['AN515',              'ci5-12500h','rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.20, 79990,  75],
            ['AN517',              'ci7-12700h','rtx4060', 'd17-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.60, 94990,  100],
            ['AN16',               'ci7-13700h','rtx4060', 'd16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 109990, 100],
            ['AN17',               'ci7-13700h','rtx4070', 'd17-wqhd-ips-165',  16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.80, 129990, 115],
        ],

        // ── Nitro 5 ──
        'Nitro 5': [
            ['AN515-43',           'r5-3550h',  'rx560x',  'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 2.20, 49990,  50],
            ['AN515-54',           'ci5-9300h', 'gtx1650', 'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 2.30, 52990,  50],
            ['AN515-57',           'ci5-11400h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.20, 64990,  75],
            ['AN515-58',           'ci5-12500h','rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.20, 79990,  75],
            ['AN517-54',           'ci5-12500h','rtx3050', 'd17-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.60, 72990,  75],
        ],

        // ── Nitro 16 ──
        'Nitro 16': [
            ['AN16-41',            'r7-7735hs', 'rtx4050', 'd16-wuxga-ips-165', 16, 'DDR5',    512,  'Gen 4 NVMe', 76, 'Plastic', 2.50, 89990,  85],
            ['AN16-42',            'r7-8845hs', 'rtx4060', 'd16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 109990, 100],
            ['AN16-73',            'ci7-14700hx','rtx4070','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 139990, 115],
        ],

        // ── Nitro 17 ──
        'Nitro 17': [
            ['AN17-41',            'r7-7735hs', 'rtx4050', 'd17-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 76, 'Plastic', 2.80, 89990,  85],
            ['AN17-71',            'ci7-13700h','rtx4060', 'd17-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.80, 109990, 100],
            ['AN17-73',            'ci7-14700hx','rtx4070','d17-wqhd-ips-165',  16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.80, 139990, 115],
        ],

        // ── Nitro V (umbrella) ──
        'Nitro V': [
            ['ANV15',              'ci5-13420h','rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.10, 72990,  75],
            ['ANV16',              'ci5-13500h','rtx4050', 'd16-wuxga-ips-165', 16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.30, 76990,  75],
            ['ANV15-51',           'ci5-13420h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.10, 62990,  75],
        ],

        // ── Nitro V 15 ──
        'Nitro V 15': [
            ['ANV15-51',           'ci5-13420h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.10, 62990,  75],
            ['ANV15-41',           'r5-7535hs', 'rtx4050', 'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 57, 'Plastic', 2.10, 72990,  85],
            ['ANV15-71',           'ci7-13700h','rtx4060', 'd15-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 57, 'Plastic', 2.10, 89990,  100],
        ],

        // ── Nitro V 16 ──
        'Nitro V 16': [
            ['ANV16-41',           'r7-7735hs', 'rtx4050', 'd16-wuxga-ips-165', 16, 'DDR5',    512,  'Gen 4 NVMe', 76, 'Plastic', 2.30, 79990,  85],
            ['ANV16-71',           'ci7-13700h','rtx4060', 'd16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.30, 94990,  100],
        ],
    };

    // Store combined data for Part 4
    const ALL_PART3 = Object.assign({}, PREV_MODELS, PART3_MODELS);
    window._ACERDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART3 };

})();

