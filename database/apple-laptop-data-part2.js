/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Apple MacBook Database — Part 2
 * MacBook Pro Families (All Sizes) + MacBook 12-inch
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve Part 1 data
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PART1_MODELS } = window._APPLEDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5B. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART2_MODELS = {

        // ── MacBook Pro (umbrella — current / recent models) ──
        'MacBook Pro': [
            ['A2338',              'm1',         null,      'd133-liqretina-ips-60',  8,  'Unified', 256,  'Gen 3 NVMe', 58.2, 'Aluminum', 1.40, 122900, 0],
            ['A2442',              'm1pro-10c',  null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 70.0, 'Aluminum', 1.60, 194900, 0],
            ['A2779',              'm2pro-12c',  null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 70.0, 'Aluminum', 1.55, 199900, 0],
            ['A2991',              'm3pro-12c',  null,      'd162-liqretxdr-miniled', 18, 'Unified', 512,  'Gen 4 NVMe', 100,  'Aluminum', 2.14, 249900, 0],
            ['A3112',              'm4',         null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.55, 169900, 0],
            ['A3185',              'm4pro-14c',  null,      'd142-liqretxdr-miniled', 24, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.60, 199900, 0],
            ['A3403',              'm4max-16c',  null,      'd162-liqretxdr-miniled', 36, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.14, 399900, 0],
            ['A3434',              'm5',         null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.55, 169900, 0],
            ['MacBook Pro 14 M5 Pro', 'm5pro',   null,      'd142-liqretxdr-miniled', 24, 'Unified', 1000, 'Gen 4 NVMe', 72.4, 'Aluminum', 1.60, 299900, 0],
            ['MacBook Pro 16 M5 Max', 'm5max',   null,      'd162-liqretxdr-miniled', 36, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.15, 499900, 0],
        ],

        // ── MacBook Pro 13-inch ──
        'MacBook Pro 13-inch': [
            ['A1278',              'ci7-3520m',  null,      'd13-nonretina-ips-60',   8,  'DDR3',    500,  'SATA SSD',   63.5, 'Aluminum', 2.06, 84900,  0],
            ['A2159',              'ci5-8257u',  null,      'd13-retina-pro-ips-60',  8,  'LPDDR3',  256,  'Gen 3 NVMe', 58.2, 'Aluminum', 1.37, 129900, 0],
            ['A2251',              'ci5-1038ng7',null,      'd13-retina-pro-ips-60',  16, 'LPDDR4X', 512,  'Gen 3 NVMe', 58.0, 'Aluminum', 1.40, 179900, 0],
            ['A2338',              'm1',         null,      'd133-liqretina-ips-60',  8,  'Unified', 256,  'Gen 3 NVMe', 58.2, 'Aluminum', 1.40, 122900, 0],
            ['A2338 M2',           'm2',         null,      'd133-liqretina-ips-60',  8,  'Unified', 256,  'Gen 4 NVMe', 58.2, 'Aluminum', 1.40, 129900, 0],
        ],

        // ── MacBook Pro 14-inch ──
        'MacBook Pro 14-inch': [
            ['A2442',              'm1pro-10c',  null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 70.0, 'Aluminum', 1.60, 194900, 0],
            ['A2779',              'm2pro-12c',  null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 70.0, 'Aluminum', 1.55, 199900, 0],
            ['A2918',              'm3',         null,      'd142-liqretxdr-miniled', 8,  'Unified', 512,  'Gen 4 NVMe', 70.0, 'Aluminum', 1.55, 169900, 0],
            ['A2992',              'm3pro-11c',  null,      'd142-liqretxdr-miniled', 18, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.61, 199900, 0],
            ['A3112',              'm4',         null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.55, 169900, 0],
            ['A3185',              'm4pro-14c',  null,      'd142-liqretxdr-miniled', 24, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.60, 199900, 0],
            ['A3434',              'm5',         null,      'd142-liqretxdr-miniled', 16, 'Unified', 512,  'Gen 4 NVMe', 72.4, 'Aluminum', 1.55, 169900, 0],
            ['MacBook Pro 14 M5 Pro', 'm5pro',   null,      'd142-liqretxdr-miniled', 24, 'Unified', 1000, 'Gen 4 NVMe', 72.4, 'Aluminum', 1.60, 299900, 0],
        ],

        // ── MacBook Pro 15-inch ──
        'MacBook Pro 15-inch': [
            ['A1707',              'ci7-7700hq', 'r5-m555', 'd154-retina-ips-60',     16, 'LPDDR3',  256,  'Gen 3 NVMe', 76.0, 'Aluminum', 1.83, 199900, 35],
            ['A1990',              'ci7-8750h',  'r5-555x', 'd154-retina-ips-60',     16, 'DDR4',    256,  'Gen 3 NVMe', 83.6, 'Aluminum', 1.83, 229900, 35],
        ],

        // ── MacBook Pro 16-inch ──
        'MacBook Pro 16-inch': [
            ['A2141',              'ci7-9750h',  'r5-5300m','d16-retina-ips-60',      16, 'DDR4',    512,  'Gen 3 NVMe', 100,  'Aluminum', 2.00, 239900, 35],
            ['A2485',              'm1max-10c',  null,      'd162-liqretxdr-miniled',  32, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.15, 349900, 0],
            ['A2780',              'm2max-12c',  null,      'd162-liqretxdr-miniled',  32, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.15, 349900, 0],
            ['A2991',              'm3max-16c',  null,      'd162-liqretxdr-miniled',  36, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.14, 399900, 0],
            ['A3403',              'm4max-16c',  null,      'd162-liqretxdr-miniled',  36, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.14, 399900, 0],
            ['MacBook Pro 16 M5 Max', 'm5max',   null,      'd162-liqretxdr-miniled',  36, 'Unified', 1000, 'Gen 4 NVMe', 100,  'Aluminum', 2.15, 499900, 0],
        ],

        // ── MacBook (12-inch, umbrella) ──
        'MacBook': [
            ['A1534',              'cm1-1200',   null,      'd12-retina-ips-60',       8,  'LPDDR3',  256,  'Gen 3 NVMe', 39.7, 'Aluminum', 0.92, 99900,  0],
        ],

        // ── MacBook 12-inch ──
        'MacBook 12-inch': [
            ['A1534',              'cm1-1200',   null,      'd12-retina-ips-60',       8,  'LPDDR3',  256,  'Gen 3 NVMe', 39.7, 'Aluminum', 0.92, 99900,  0],
        ],
    };

    // Store combined data for Part 3
    const ALL_PART2 = Object.assign({}, PART1_MODELS, PART2_MODELS);
    window._APPLEDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART2 };

})();

