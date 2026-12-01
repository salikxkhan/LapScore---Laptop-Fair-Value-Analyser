/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MSI Laptop Database — Part 3
 * Katana / Cyborg / Sword / Pulse / Thin / Bravo Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV } = window._MSIDB_PART1;

    const PART3 = {

        // ── Katana (umbrella) ──
        'Katana': [
            ['GF66 12UE',         'ci5-12500h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 99990,  80],
            ['GF66 12UGS',        'ci7-12650h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 139990, 115],
            ['GF76 12UGK',        'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 149990, 120],
            ['15 B13UDXK',        'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 74990,  40],
            ['17 B13UCXK',        'ci7-13620h', 'rtx3050',   'd17-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 79990,  40],
        ],

        // ── Katana 15 ──
        'Katana 15': [
            ['B12VFK',            'ci7-12700h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 129990, 85],
            ['B13U',              'ci5-13420h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 69990,  40],
            ['B13UDXK',           'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 74990,  40],
            ['B13VGK',            'ci7-13620h', 'rtx4070',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 149990, 105],
        ],

        // ── Katana 17 ──
        'Katana 17': [
            ['B13UCXK',           'ci7-13620h', 'rtx3050',   'd17-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 79990,  40],
            ['B13VF',             'ci7-13700h', 'rtx4060',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 139990, 100],
            ['B13VEK',            'ci7-13620h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 119990, 70],
        ],

        // ── Cyborg (umbrella) ──
        'Cyborg': [
            ['14 A13UDX',         'ci5-13420h', 'rtx3050',   'd14-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.60, 69990,  40],
            ['15 A13VE',          'ci5-13420h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 84990,  60],
            ['15 C13WF',          'ci5-13420h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 99990,  80],
            ['15 Max C13WF',      'ci7-13620h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',   1000, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 109990, 85],
            ['15 Max C13WG',      'ci7-13700h', 'rtx4070',   'd15-fhd-ips-144',   16, 'DDR5',   1000, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 139990, 105],
        ],

        // ── Cyborg 14 ──
        'Cyborg 14': [
            ['A12VE',             'ci5-12450h', 'rtx4050',   'd14-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.60, 74990,  55],
            ['A13UDX',            'ci5-13420h', 'rtx3050',   'd14-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.60, 69990,  40],
            ['A13VE',             'ci5-13420h', 'rtx4050',   'd14-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.60, 79990,  60],
        ],

        // ── Cyborg 15 ──
        'Cyborg 15': [
            ['A12UDX',            'ci5-12450h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 64990,  40],
            ['A13VE',             'ci5-13420h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 84990,  60],
            ['C13WF',             'ci5-13420h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  1.98, 99990,  80],
        ],

        // ── Cyborg 16 ──
        'Cyborg 16': [
            ['HX',                'ci7-13700hx','rtx4060',   'd16-wuxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.20, 129990, 100],
            ['AI',                'cu5-125h',   'rtx4050',   'd16-wuxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Plastic',  2.20, 109990, 70],
        ],

        // ── Sword (umbrella) ──
        'Sword': [
            ['15 A12UG',          'ci7-12700h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 129990, 105],
            ['15 A12VF',          'ci7-12700h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 139990, 85],
            ['15 A13UCX',         'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 79990,  40],
            ['15 A13UDX',         'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 84990,  40],
            ['17 A12UG',          'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 139990, 120],
            ['17 A13VE',          'ci7-13700h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 119990, 70],
        ],

        // ── Sword 15 ──
        'Sword 15': [
            ['A12UG',             'ci7-12700h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 129990, 105],
            ['A12VF',             'ci7-12700h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 139990, 85],
            ['A13UCX',            'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 79990,  40],
            ['A13UDX',            'ci7-13620h', 'rtx3050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 84990,  40],
        ],

        // ── Sword 16 ──
        'Sword 16': [
            ['HX',                'ci7-13700hx','rtx4060',   'd16-wuxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.30, 139990, 100],
        ],

        // ── Sword 17 ──
        'Sword 17': [
            ['A12UG',             'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 139990, 120],
            ['A13UCX',            'ci7-13620h', 'rtx3050',   'd17-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 84990,  40],
            ['A13VE',             'ci7-13700h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 119990, 70],
        ],

        // ── Pulse (umbrella) ──
        'Pulse': [
            ['GL66 12UCK',        'ci5-12500h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 74990,  40],
            ['GL66 12UGK',        'ci7-12700h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 139990, 115],
            ['GL76 12UCK',        'ci5-12500h', 'rtx3050',   'd17-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 79990,  40],
            ['15 B13VGK',         'ci7-13700h', 'rtx4070',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 149990, 105],
            ['17 B13VGK',         'ci7-13700h', 'rtx4070',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 154990, 110],
        ],

        // ── Pulse 15 ──
        'Pulse 15': [
            ['B12UE',             'ci7-12700h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 109990, 80],
            ['B13V',              'ci5-13500h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 99990,  65],
            ['B13VGK',            'ci7-13700h', 'rtx4070',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 149990, 105],
        ],

        // ── Pulse 17 ──
        'Pulse 17': [
            ['B12U',              'ci7-12700h', 'rtx3050',   'd17-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 79990,  40],
            ['B13V',              'ci5-13500h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 104990, 65],
        ],

        // ── Thin (umbrella) ──
        'Thin': [
            ['GF63 12VE',         'ci5-12450h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 69990,  55],
            ['GF63 12VF',         'ci7-12650h', 'rtx4060',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 89990,  75],
            ['GF63 13VE',         'ci5-13420h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR5',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 74990,  60],
            ['15 B12UCX',         'ci5-12450h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 59990,  40],
            ['16 B13V',           'ci5-13500h', 'rtx4050',   'd16-wuxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.00, 84990,  60],
        ],

        // ── Thin GF Series ──
        'Thin GF Series': [
            ['GF63',              'ci5-12450h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 69990,  55],
            ['GF64',              'ci5-13420h', 'rtx4050',   'd16-wuxga-ips-165',  8, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.00, 79990,  60],
            ['GF65',              'ci5-10500h', 'gtx1650',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 59990,  40],
        ],

        // ── Thin 15 ──
        'Thin 15': [
            ['B12UCX',            'ci5-12450h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 59990,  40],
            ['B12VE',             'ci5-12450h', 'rtx4050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 69990,  55],
            ['B13V',              'ci5-13420h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 52.4, 'Plastic',  1.86, 79990,  65],
        ],

        // ── Thin 16 ──
        'Thin 16': [
            ['B12V',              'ci5-12450h', 'rtx4050',   'd16-wuxga-ips-165',  8, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.00, 79990,  55],
            ['B13V',              'ci5-13500h', 'rtx4050',   'd16-wuxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.00, 84990,  60],
        ],

        // ── Bravo (umbrella) ──
        'Bravo': [
            ['15 A4DDR',          'r5-4600h',   'rx5500m',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 59990,  50],
            ['15 A4DCR',          'r5-4600h',   'rx5500m',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 64990,  50],
            ['15 B5DD',           'r5-5600h',   'rx6600m',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.35, 69990,  60],
            ['17 A4DDR',          'r5-4600h',   'rx5500m',   'd17-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.30, 64990,  50],
        ],

        // ── Bravo 15 ──
        'Bravo 15': [
            ['A4DDR',             'r5-4600h',   'rx5500m',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 59990,  50],
            ['A4DCR',             'r5-4600h',   'rx5500m',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 64990,  50],
            ['B5DD',              'r5-5600h',   'rx6600m',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.35, 69990,  60],
        ],

        // ── Bravo 17 ──
        'Bravo 17': [
            ['A4DDR',             'r5-4600h',   'rx5500m',   'd17-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.30, 64990,  50],
            ['B5DD',              'r5-5600h',   'rx6600m',   'd17-fhd-ips-144',    8, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  2.30, 74990,  60],
        ],
    };

    const MERGED = Object.assign({}, PREV, PART3);
    window._MSIDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: MERGED };

})();

