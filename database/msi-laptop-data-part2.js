/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MSI Laptop Database — Part 2
 * Stealth / Raider / Titan / Vector / Crosshair Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    const { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: PREV } = window._MSIDB_PART1;

    const PART2 = {

        // ── Stealth (umbrella) ──
        'Stealth': [
            ['GS66 11UG',         'ci7-11800h', 'rtx3070',   'd15-fhd-ips-360',   32, 'DDR4',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.10, 199990, 100],
            ['GS66 12UE',         'ci7-12700h', 'rtx3060',   'd15-fhd-ips-240',   16, 'DDR5',    512, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.10, 179990, 100],
            ['GS77 12UH',         'ci7-12700h', 'rtx3080',   'd17-qhd-ips-240',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 249990, 120],
            ['Stealth 15 A13VE',  'ci7-13700h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.86, 159990, 60],
            ['Stealth 16 A13VF',  'ci7-13700h', 'rtx4060',   'd16-wqxga-ips-240', 16, 'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 179990, 100],
            ['Stealth 17 A13VE',  'ci7-13700h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 169990, 80],
        ],

        // ── Stealth 14 ──
        'Stealth 14': [
            ['Studio A13V',       'ci7-13700h', 'rtx4060',   'd14-qhd-ips-120',   32, 'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.70, 189990, 75],
            ['A1V',               'cu7-155h',   'rtx4060',   'd14-oled-2.8k-120', 32, 'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.70, 199990, 75],
        ],

        // ── Stealth 15 ──
        'Stealth 15': [
            ['M A12UE',           'ci7-12700h', 'rtx3060',   'd15-fhd-ips-240',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 1.86, 149990, 80],
            ['A13VE',             'ci7-13700h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.86, 159990, 60],
            ['Studio A13VE',      'ci7-13700h', 'rtx4060',   'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.86, 189990, 80],
        ],

        // ── Stealth 16 ──
        'Stealth 16': [
            ['Studio A13VE',      'ci9-13900h', 'rtx4060',   'd16-oled-2k-120',   32, 'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.00, 209990, 100],
            ['A13VF',             'ci7-13700h', 'rtx4060',   'd16-wqxga-ips-240', 16, 'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 179990, 100],
            ['AI Studio',         'cu7-155h',   'rtx4070',   'd16-oled-2k-120',   32, 'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.00, 239990, 105],
        ],

        // ── Stealth 17 ──
        'Stealth 17': [
            ['Studio A13VE',      'ci9-13900h', 'rtx4060',   'd17-qhd-ips-240',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.40, 219990, 120],
            ['A13VE',             'ci7-13700h', 'rtx4050',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 169990, 80],
        ],

        // ── Stealth Studio ──
        'Stealth Studio': [
            ['14',                'ci7-13700h', 'rtx4060',   'd14-qhd-ips-120',   32, 'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.70, 189990, 75],
            ['16',                'ci9-13900h', 'rtx4060',   'd16-oled-2k-120',   32, 'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.00, 209990, 100],
            ['17',                'ci9-13900h', 'rtx4060',   'd17-qhd-ips-240',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.40, 219990, 120],
        ],

        // ── Raider (umbrella) ──
        'Raider': [
            ['GE66 12UGS',       'ci7-12700h', 'rtx3070ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.25, 219990, 125],
            ['GE67HX 12UHS',     'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.38, 279990, 150],
            ['GE76 12UH',        'ci7-12700h', 'rtx3080',   'd17-fhd-ips-360',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.90, 249990, 130],
            ['GE77HX 12UH',      'ci9-12900hx','rtx3080ti', 'd17-qhd-ips-240',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.99, 329990, 175],
            ['GE78HX 13VG',      'ci9-13980hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.60, 249990, 120],
            ['18HX',             'ci9-14900hx','rtx4090',   'd18-uhd-miniled-120',64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 449990, 175],
        ],

        // ── Raider GE Series ──
        'Raider GE Series': [
            ['GE66',              'ci7-12700h', 'rtx3070ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.25, 219990, 125],
            ['GE67HX',            'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.38, 279990, 150],
            ['GE76',              'ci7-12700h', 'rtx3080',   'd17-fhd-ips-360',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.90, 249990, 130],
            ['GE77HX',            'ci9-12900hx','rtx3080ti', 'd17-qhd-ips-240',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.99, 329990, 175],
            ['GE78HX',            'ci9-13980hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.60, 249990, 120],
        ],

        // ── Raider 16 ──
        'Raider 16': [
            ['GE66',              'ci7-12700h', 'rtx3070ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.25, 219990, 125],
            ['GE68',              'ci9-13900hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.60, 249990, 120],
        ],

        // ── Titan (umbrella) ──
        'Titan': [
            ['GT77 12UHS',        'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 399990, 175],
            ['GT77HX',            'ci9-13980hx','rtx4090',   'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 449990, 175],
            ['GT83',              'ci9-14900hx','rtx4090',   'd18-uhd-miniled-120',128,'DDR5',   4000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 549990, 175],
        ],

        // ── Titan GT Series ──
        'Titan GT Series': [
            ['GT76',              'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 379990, 175],
            ['GT77',              'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 399990, 175],
            ['GT83',              'ci9-14900hx','rtx4090',   'd18-uhd-miniled-120',128,'DDR5',   4000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 549990, 175],
        ],

        // ── Titan GT77 ──
        'Titan GT77': [
            ['12UHS',             'ci9-12900hx','rtx3080ti', 'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 399990, 175],
            ['HX',                'ci9-13980hx','rtx4090',   'd17-uhd-ips-120',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 449990, 175],
            ['AI',                'ci9-14900hx','rtx4090',   'd17-uhd-ips-120',   64, 'DDR5',   4000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.30, 499990, 175],
        ],

        // ── Titan GT83 ──
        'Titan GT83': [
            ['VR',                'ci7-12800hx','rtx3080',   'd18-uhd-miniled-120',64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 349990, 150],
            ['8RF',               'ci9-12900hx','rtx3080ti', 'd18-uhd-miniled-120',64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.60, 399990, 175],
        ],

        // ── Vector (umbrella) ──
        'Vector': [
            ['GP66 12UE',         'ci7-12700h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.10, 129990, 100],
            ['GP66HX 12UHS',      'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.25, 249990, 150],
            ['GP76 12UGS',        'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 189990, 125],
            ['GP76HX 12UGS',      'ci9-12900hx','rtx3070ti', 'd17-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 219990, 140],
            ['GP77 13VF',         'ci7-13700h', 'rtx4060',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 169990, 115],
        ],

        // ── Vector GP Series ──
        'Vector GP Series': [
            ['GP66',              'ci7-12700h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.10, 129990, 100],
            ['GP66HX',            'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.25, 249990, 150],
            ['GP76',              'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 189990, 125],
            ['GP76HX',            'ci9-12900hx','rtx3070ti', 'd17-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 219990, 140],
            ['GP77',              'ci7-13700h', 'rtx4060',   'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 169990, 115],
        ],

        // ── Vector GF Series ──
        'Vector GF Series': [
            ['GF63',              'ci5-12450h', 'rtx3050',   'd15-fhd-ips-144',    8, 'DDR4',    512, 'Gen 4 NVMe', 51.0, 'Plastic',  1.86, 64990,  40],
            ['GF65',              'ci5-10300h', 'gtx1660ti', 'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Plastic',  1.86, 79990,  60],
            ['GF66',              'ci5-12500h', 'rtx3060',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.10, 99990,  80],
        ],

        // ── Vector HX ──
        'Vector HX': [
            ['GP66HX',            'ci9-12900hx','rtx3080ti', 'd15-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.25, 249990, 150],
            ['GP76HX',            'ci9-12900hx','rtx3070ti', 'd17-qhd-ips-165',   32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.70, 219990, 140],
            ['GP68HX',            'ci9-13980hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 65.0, 'Plastic',  2.40, 229990, 120],
        ],

        // ── Crosshair (umbrella) ──
        'Crosshair': [
            ['15 B12UGZ',         'ci7-12700h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 149990, 115],
            ['15 C12VE',          'ci5-12500h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 124990, 70],
            ['15 B12U',           'ci7-12700h', 'rtx3050',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 99990,  40],
            ['17 B12UGZO',        'ci7-12700h', 'rtx3070ti', 'd17-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 159990, 125],
            ['17 C12VG',          'ci7-12700h', 'rtx4070',   'd17-fhd-ips-144',   16, 'DDR5',   1000, 'Gen 4 NVMe', 53.5, 'Plastic',  2.60, 189990, 120],
        ],

        // ── Crosshair 15 ──
        'Crosshair 15': [
            ['B12U',              'ci7-12700h', 'rtx3050',   'd15-fhd-ips-144',   16, 'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 99990,  40],
            ['B12UGZ',            'ci7-12700h', 'rtx3070ti', 'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 149990, 115],
            ['C12VE',             'ci5-12500h', 'rtx4050',   'd15-fhd-ips-144',   16, 'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Plastic',  2.25, 124990, 70],
        ],

        // ── Crosshair 16 ──
        'Crosshair 16': [
            ['HX',                'ci9-13900hx','rtx4070',   'd16-wqxga-ips-240', 32, 'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Plastic',  2.40, 209990, 120],
            ['AI',                'cu7-155h',   'rtx4060',   'd16-wqxga-ips-165', 16, 'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Plastic',  2.30, 169990, 100],
        ],
    };

    const MERGED = Object.assign({}, PREV, PART2);
    window._MSIDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: MERGED };

})();

