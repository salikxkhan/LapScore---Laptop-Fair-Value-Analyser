/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 4
 * Predator, Predator Helios, Predator Helios Neo, Predator Triton,
 * Predator Triton Neo, Predator Helios 300, Predator Helios 500 Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // Retrieve accumulated data from Part 3
    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV_MODELS } = window._ACERDB_PART1;

    // ═══════════════════════════════════════════════════════════════════════════
    // 5D. MODEL DEFINITIONS (continued)
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════

    const PART4_MODELS = {

        // ── Predator (umbrella) ──
        'Predator': [
            ['Helios 300',         'ci7-12700h','rtx3070ti','d15-fhd-ips-165',  16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.35, 149990, 125],
            ['Helios 16',          'ci9-13900hx','rtx4080','d16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.60, 249990, 150],
            ['Helios Neo 16',      'ci7-13700hx','rtx4060','d16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 129990, 100],
            ['Triton 300',         'ci7-11800h','rtx3060', 'd14-wqhd-ips-165',  16, 'DDR4',    1000, 'Gen 4 NVMe', 76, 'Aluminum', 1.70, 129990, 90],
            ['Triton 500',         'ci9-12900h','rtx3080', 'd16-wqxga-ips-240', 32, 'DDR5',    2000, 'Gen 4 NVMe', 99, 'Aluminum', 2.40, 299990, 150],
        ],

        // ── Predator Helios ──
        'Predator Helios': [
            ['PH315',              'ci7-12700h','rtx3060', 'd15-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Plastic', 2.35, 109990, 100],
            ['PH317',              'ci7-12700h','rtx3070ti','d17-fhd-ips-165',  16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.80, 139990, 125],
            ['PH16',               'ci9-14900hx','rtx4080','d16-wqxga-ips-240', 32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Aluminum', 2.60, 249990, 150],
            ['PH18',               'ci9-14900hx','rtx4090','d18-wqxga-ips-165', 64, 'DDR5',    2000, 'Gen 4 NVMe', 99, 'Aluminum', 3.20, 379990, 175],
        ],

        // ── Predator Helios Neo ──
        'Predator Helios Neo': [
            ['PHN16-71-747H',      'ci7-13700hx','rtx4060','d16-wuxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 129990, 100],
            ['PHN16-72',           'ci7-14700hx','rtx4070','d16-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 76, 'Plastic', 2.50, 149990, 115],
            ['PHN18-71',           'ci7-13700hx','rtx4060','d18-wqxga-ips-165', 16, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Plastic', 2.95, 139990, 100],
        ],

        // ── Predator Triton ──
        'Predator Triton': [
            ['PT314',              'ci7-12700h','rtx3060', 'd14-wqhd-ips-165',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 76, 'Aluminum', 1.70, 149990, 90],
            ['PT515',              'ci9-12900h','rtx3080', 'd15-wqhd-ips-165',  32, 'DDR5',    2000, 'Gen 4 NVMe', 99, 'Aluminum', 2.40, 279990, 150],
            ['PT516',              'ci9-13900hx','rtx4090','d16-wqxga-ips-240', 32, 'DDR5',    2000, 'Gen 4 NVMe', 99, 'Aluminum', 2.60, 349990, 175],
            ['PT718',              'ci9-14900hx','rtx4090','d18-wqxga-ips-165', 64, 'DDR5',    4000, 'Gen 4 NVMe', 99, 'Aluminum', 3.50, 449990, 175],
        ],

        // ── Predator Triton Neo ──
        'Predator Triton Neo': [
            ['PTN14',              'cu7-155h',  'rtx4060', 'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.55, 149990, 90],
            ['PTN16',              'cu9-185h',  'rtx4070', 'd16-wqxga-ips-240', 32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 76, 'Aluminum', 1.85, 179990, 115],
        ],

        // ── Predator Helios 300 ──
        'Predator Helios 300': [
            ['PH315-52',           'ci7-9750h', 'gtx1660ti','d15-fhd-ips-144',  16, 'DDR4',    512,  'Gen 3 NVMe', 58, 'Plastic', 2.30, 89990,  80],
            ['PH315-53',           'ci7-10750h','rtx2060', 'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 59, 'Plastic', 2.30, 104990, 90],
            ['PH315-54',           'ci7-11800h','rtx3060', 'd15-fhd-ips-165',   16, 'DDR4',    1000, 'Gen 4 NVMe', 59, 'Plastic', 2.30, 119990, 100],
            ['PH317-55',           'ci7-11800h','rtx3070', 'd17-fhd-ips-144',   16, 'DDR4',    1000, 'Gen 4 NVMe', 59, 'Plastic', 2.80, 149990, 115],
        ],

        // ── Predator Helios 500 ──
        'Predator Helios 500': [
            ['PH517-51',           'ci9-12900h','rtx3080', 'd17-fhd-ips-144',   32, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 3.50, 249990, 150],
            ['PH517-61',           'ci9-13900hx','rtx4090','d17-wqhd-ips-240',  64, 'DDR5',    2000, 'Gen 4 NVMe', 90, 'Aluminum', 3.60, 399990, 175],
        ],
    };

    // Store combined data for Part 5
    const ALL_PART4 = Object.assign({}, PREV_MODELS, PART4_MODELS);
    window._ACERDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: ALL_PART4 };

})();

