/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Scoring Backend Orchestrator & Market Intelligence Layer v3.0
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Separate backend controller module that:
 *   1. Sanitizes and normalizes incoming form payloads
 *   2. Routes Apple Silicon MacBooks → LapScoreMacEngine
 *      and Windows/x86/Snapdragon PCs → LapScoreWindowsEngine
 *   3. Enriches results with 2026 Indian Market Alternatives, Comparison Matrix,
 *      Budget Ideal Specs, and Software / Gaming FPS Predictions
 *
 * Works natively in both Browser (<script>) and Node.js (CommonJS) environments.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function (root) {
    'use strict';

    // ═════════════════════════════════════════════════════════════════════════
    // 1. VERIFIED 2026 INDIAN MARKET LAPTOP CATALOG (Scored on new 0–1000 scale)
    // ═════════════════════════════════════════════════════════════════════════

    const MARKET_CATALOG_2026 = [
        // ── Entry Level (Under ₹45,000) ──────────────────────────────────────
        {
            name: 'ASUS Vivobook 15 (12th Gen)', brand: 'ASUS',
            cpu: 'Core i3 12th Gen', gpu: 'Intel UHD Graphics',
            ram: '8GB DDR4', storage: '512GB Gen3 SSD',
            display: '15.6" FHD 60Hz IPS', battery: '42Wh | Plastic',
            price: 34990, score: 315,
            pros: ['Affordable everyday price', '512GB NVMe included', 'Full-size keyboard with numpad'],
            cons: ['8GB DDR4 bottlenecks multitasking', 'Basic 45% NTSC display & 42Wh battery']
        },
        {
            name: 'Lenovo IdeaPad Slim 3', brand: 'Lenovo',
            cpu: 'Core i3 13th Gen', gpu: 'Intel UHD Graphics',
            ram: '8GB LPDDR5', storage: '512GB Gen4 SSD',
            display: '15.6" FHD IPS', battery: '47Wh | Plastic',
            price: 38990, score: 375,
            pros: ['Faster LPDDR5 memory at budget', 'Tactile keyboard & privacy shutter', 'Rapid Charge Boost'],
            cons: ['8GB soldered RAM cannot be upgraded', 'Plastic chassis flex']
        },
        {
            name: 'Acer Aspire Lite (Ryzen 5)', brand: 'Acer',
            cpu: 'Ryzen 5 5625U / 7430U', gpu: 'AMD Radeon Vega',
            ram: '16GB DDR4', storage: '512GB Gen3 SSD',
            display: '15.6" FHD IPS', battery: '45Wh | Metal Lid',
            price: 41990, score: 445,
            pros: ['16GB RAM out of the box', 'Capable 6-core Ryzen efficiency', 'Slim form factor'],
            cons: ['Older DDR4 platform', 'Average speaker & webcam quality']
        },

        // ── Mid-Range (₹45,000 – ₹75,000) ────────────────────────────────────
        {
            name: 'ASUS Vivobook Go 15 OLED', brand: 'ASUS',
            cpu: 'Ryzen 5 7520U', gpu: 'Radeon 610M',
            ram: '16GB LPDDR5', storage: '512GB Gen3 SSD',
            display: '15.6" FHD OLED 60Hz', battery: '50Wh | Plastic',
            price: 49990, score: 515,
            pros: ['Vibrant 100% DCI-P3 OLED under ₹50K', '16GB LPDDR5 for smooth browsing', 'Good battery efficiency'],
            cons: ['Quad-core Zen 2 CPU limits heavy compiling', 'Not built for 3D gaming']
        },
        {
            name: 'Acer Swift Go 14 (Core Ultra)', brand: 'Acer',
            cpu: 'Core Ultra 5 125H', gpu: 'Intel Arc Graphics',
            ram: '16GB LPDDR5X', storage: '512GB Gen4 SSD',
            display: '14" 2.8K OLED 90Hz', battery: '65Wh | Aluminum',
            price: 64990, score: 635,
            pros: ['2.8K 90Hz OLED display', 'Fast LPDDR5X & dual Thunderbolt 4', 'Dedicated AI NPU'],
            cons: ['90Hz OLED lowers battery to ~7-8h', 'Soldered 16GB RAM']
        },
        {
            name: 'Lenovo LOQ 15 (RTX 4050)', brand: 'Lenovo',
            cpu: 'Core i5-13450HX', gpu: 'RTX 4050 (95W)',
            ram: '16GB DDR5', storage: '512GB Gen4 SSD',
            display: '15.6" FHD 144Hz 100% sRGB', battery: '60Wh | Mixed',
            price: 72990, score: 670,
            pros: ['100% sRGB 144Hz panel rare at this price', 'Strong HX CPU + 95W RTX 4050', 'Upgradeable RAM & dual SSD slots'],
            cons: ['Battery life ~3.5-4.5h unplugged', '2.38kg weight']
        },

        // ── Upper-Mid & Creators (₹75,000 – ₹1,20,000) ───────────────────────
        {
            name: 'Lenovo LOQ 15 (RTX 4060)', brand: 'Lenovo',
            cpu: 'Ryzen 7 7435HS / 8845HS', gpu: 'RTX 4060 (105W)',
            ram: '24GB DDR5', storage: '512GB Gen4 SSD',
            display: '15.6" FHD 144Hz', battery: '60Wh | Mixed',
            price: 84990, score: 715,
            pros: ['8GB RTX 4060 with 24GB DDR5 RAM', 'Strong 1080p ultra gaming & Blender value', 'Sturdy cooling system'],
            cons: ['7435HS variant lacks iGPU (shorter battery)', '512GB SSD fills quickly with AAA games']
        },
        {
            name: 'ASUS Zenbook 14 OLED (Series 2)', brand: 'ASUS',
            cpu: 'Core Ultra 7 258V / 155H', gpu: 'Intel Arc 140V',
            ram: '16GB / 32GB LPDDR5X', storage: '1TB Gen4 SSD',
            display: '14" 3K OLED 120Hz', battery: '75Wh | Aluminum',
            price: 99990, score: 705,
            pros: ['Flagship 3K 120Hz OLED display', '12–15h real-world battery (Lunar Lake)', '1.2kg ultra-portable metal chassis'],
            cons: ['Not meant for heavy AAA ray-tracing games', 'RAM is on-package (non-upgradable)']
        },
        {
            name: 'MacBook Air 13" M4 (16GB/512GB)', brand: 'Apple',
            cpu: 'Apple M4 (10-core)', gpu: '10-core Apple GPU',
            ram: '16GB Unified', storage: '512GB NVMe SSD',
            display: '13.6" Liquid Retina 60Hz', battery: '52.6Wh | Aluminum',
            price: 114900, score: 660,
            pros: ['15–18h real-world battery & fanless silence', 'Class-leading single-core speed (3,800 GB6)', '12MP Center Stage + MagSafe 3'],
            cons: ['60Hz IPS display lacks HDR/ProMotion', 'Limited native AAA gaming library']
        },
        {
            name: 'Microsoft Surface Laptop 7', brand: 'Microsoft Surface',
            cpu: 'Snapdragon X Elite', gpu: 'Adreno X1-85',
            ram: '16GB LPDDR5X', storage: '512GB Gen4 SSD',
            display: '13.8" PixelSense 120Hz', battery: '54Wh | Aluminum',
            price: 116990, score: 685,
            pros: ['14–16h battery with 120Hz 3:2 display', '45 TOPS Copilot+ NPU', 'MacBook-grade aluminum & haptics'],
            cons: ['x86 legacy apps & anti-cheat games face ARM limits', 'Limited port count']
        },

        // ── High-End & Enthusiast (₹1,20,000 – ₹2,50,000) ────────────────────
        {
            name: 'HP Omen 16 (RTX 4060/5060)', brand: 'HP',
            cpu: 'Ryzen 7 / Core i7-14700HX', gpu: 'RTX 4060 / 5060 (140W)',
            ram: '16GB DDR5', storage: '1TB Gen4 SSD',
            display: '16.1" QHD 240Hz', battery: '83Wh | Mixed',
            price: 124990, score: 765,
            pros: ['Full-wattage GPU with QHD 240Hz panel', 'Clean, understated design', 'Large 83Wh battery'],
            cons: ['Bulky power brick', 'Upgrade to 32GB recommended for 4K editing']
        },
        {
            name: 'Lenovo Legion Pro 5i (RTX 5070)', brand: 'Lenovo',
            cpu: 'Core Ultra 9 / i7-14700HX', gpu: 'RTX 5070 (115W+)',
            ram: '32GB DDR5', storage: '1TB Gen4 SSD',
            display: '16" WQXGA 240Hz', battery: '80Wh | Aluminum Lid',
            price: 169990, score: 830,
            pros: ['DLSS 4 + strong 1440p gaming FPS', '32GB DDR5 + 1TB SSD out of box', 'Excellent ColdFront cooling'],
            cons: ['2.5kg chassis', 'Battery ~4-5h on mixed tasks']
        },
        {
            name: 'MacBook Pro 14" M4 Pro', brand: 'Apple',
            cpu: 'Apple M4 Pro (14-core)', gpu: '20-core Apple GPU',
            ram: '24GB Unified', storage: '1TB NVMe SSD',
            display: '14.2" Liquid Retina XDR 120Hz', battery: '72.4Wh | Aluminum',
            price: 214900, score: 815,
            pros: ['1600-nit Mini-LED 120Hz XDR display', 'Thunderbolt 5 & zero performance loss on battery', '273 GB/s unified memory bandwidth'],
            cons: ['Limited native Windows anti-cheat game support', 'Notch & non-upgradable internals']
        },
        {
            name: 'ASUS ROG Zephyrus G16 (OLED)', brand: 'ASUS',
            cpu: 'Core Ultra 9 285H / 185H', gpu: 'RTX 5070 Ti / 4070',
            ram: '32GB LPDDR5X', storage: '2TB Gen4 SSD',
            display: '16" 2.5K OLED 240Hz', battery: '90Wh | CNC Aluminum',
            price: 219990, score: 845,
            pros: ['CNC aluminum chassis under 1.9kg', '240Hz G-Sync OLED display', '90Wh battery + strong creator/gaming balance'],
            cons: ['Keyboard deck warms up under heavy GPU load', 'RAM is soldered']
        },

        // ── Flagship Workstation & Desktop-Class (₹2,50,000+) ────────────────
        {
            name: 'MacBook Pro 16" M5 Max', brand: 'Apple',
            cpu: 'Apple M5 Max (18-core)', gpu: '40-core Apple GPU',
            ram: '48GB Unified', storage: '1TB Gen5 SSD',
            display: '16.2" Liquid Retina XDR 120Hz', battery: '100Wh | Aluminum',
            price: 429900, score: 915,
            pros: ['Up to 614 GB/s memory bandwidth + GPU Neural Accelerators', '20+ hour battery & 1600-nit XDR', 'Hardware ProRes quad-engine acceleration'],
            cons: ['Very high India retail price', '2.14kg weight & fewer native anti-cheat AAA games']
        },
        {
            name: 'ROG Strix SCAR 18 / Alienware (RTX 5090)', brand: 'ASUS',
            cpu: 'Core Ultra 9 290HX / 275HX', gpu: 'RTX 5090 (24GB GDDR7)',
            ram: '64GB DDR5', storage: '2TB Gen5 SSD',
            display: '18" QHD+ Mini LED 240Hz', battery: '99Wh | Aluminum',
            price: 389990, score: 935,
            pros: ['Absolute peak 24GB GDDR7 mobile GPU & DLSS 4 MFG', '240Hz Mini-LED HDR + vapor chamber cooling', 'Dual M.2 + SO-DIMM upgradable'],
            cons: ['3kg+ desktop replacement weight', 'Requires 330W+ AC brick for max power']
        }
    ];

    // ═════════════════════════════════════════════════════════════════════════
    // 2. INPUT NORMALIZATION & VALIDATION
    // ═════════════════════════════════════════════════════════════════════════

    function normalizeInput(rawData) {
        const clean = {};
        if (!rawData || typeof rawData !== 'object') return clean;

        Object.keys(rawData).forEach((k) => {
            const val = rawData[k];
            clean[k] = typeof val === 'string' ? val.trim() : val;
        });

        // If user is on Apple Silicon and populated appleUnifiedMem without updating ramCapacity (or vice versa)
        if (clean.cpuBrand === 'Apple') {
            const uMem = parseInt(clean.appleUnifiedMem) || 0;
            const rCap = parseInt(clean.ramCapacity) || 0;
            if (uMem > 0 && rCap === 0) clean.ramCapacity = String(uMem);
        }

        return clean;
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 3. MARKET CONTEXT & IDEAL SPECS (2026 INDIA)
    // ═════════════════════════════════════════════════════════════════════════

    function getIdealSpecs(budget, isApple) {
        if (isApple) {
            if (budget < 85000) {
                return { cpu: 'Apple M2 / M3', gpu: '8–10-core GPU', ram: '16GB Unified (Min)', storage: '256–512GB NVMe', display: '13.6" Liquid Retina', battery: '52.6Wh (15h+)' };
            }
            if (budget < 135000) {
                return { cpu: 'Apple M4 (10-core)', gpu: '10-core GPU', ram: '16GB / 24GB Unified', storage: '512GB NVMe', display: '13.6"/15.3" Liquid Retina', battery: '52.6–66.5Wh (18h)' };
            }
            if (budget < 225000) {
                return { cpu: 'Apple M4 Pro / M5 Pro', gpu: '16–20-core GPU', ram: '24GB Unified', storage: '1TB Gen4/Gen5 SSD', display: '14.2" ProMotion XDR 120Hz', battery: '72.4Wh (18–22h)' };
            }
            return { cpu: 'Apple M5 Max (18-core)', gpu: '40-core GPU', ram: '48GB+ Unified', storage: '1TB–2TB Gen5 SSD', display: '16.2" ProMotion XDR 120Hz', battery: '100Wh (22–24h)' };
        }

        if (budget < 42000) {
            return { cpu: 'Core i3 13th / Ryzen 5', gpu: 'Integrated Graphics', ram: '8–16GB DDR4/LPDDR5', storage: '512GB NVMe SSD', display: 'FHD IPS 60Hz', battery: '45Wh+' };
        }
        if (budget < 65000) {
            return { cpu: 'Core i5 13th / Ryzen 5', gpu: 'Arc / RTX 3050 (6GB)', ram: '16GB DDR5 / LPDDR5X', storage: '512GB Gen4 NVMe', display: 'FHD IPS/OLED 120Hz', battery: '55Wh+' };
        }
        if (budget < 95000) {
            return { cpu: 'Ultra 5 / Ryzen 7 AI', gpu: 'RTX 4050/4060 / Arc 140V', ram: '16–24GB DDR5/LPDDR5X', storage: '512GB–1TB Gen4', display: 'FHD 144Hz / 2.8K OLED', battery: '65Wh+' };
        }
        if (budget < 145000) {
            return { cpu: 'Core Ultra 7 / Ryzen AI 300', gpu: 'RTX 4060/5060 / Arc B390', ram: '16–32GB DDR5/LPDDR5X', storage: '1TB Gen4 NVMe', display: 'QHD / 3K OLED 120Hz+', battery: '75Wh+' };
        }
        if (budget < 230000) {
            return { cpu: 'Ultra 9 / i9 HX / Ryzen 9', gpu: 'RTX 5070 / 5070 Ti', ram: '32GB DDR5', storage: '1TB–2TB Gen4/Gen5', display: 'QHD+ 240Hz / OLED', battery: '80–90Wh' };
        }
        return { cpu: 'Ultra 9 HX / Ryzen 9 9955HX', gpu: 'RTX 5080 / RTX 5090', ram: '64GB DDR5', storage: '2TB+ Gen5 NVMe', display: '16–18" Mini LED / OLED 240Hz', battery: '90–99Wh' };
    }

    function getMarketComparison(result, price, budget, isApple) {
        let pool = MARKET_CATALOG_2026;
        if (isApple) {
            const macs = MARKET_CATALOG_2026.filter(l => l.brand === 'Apple');
            // Include top Windows rival if Apple pool < 2
            pool = macs.length >= 2 ? macs : MARKET_CATALOG_2026;
        } else {
            pool = MARKET_CATALOG_2026.filter(l => l.brand !== 'Apple');
        }

        const targetPrice = price > 0 ? price : budget;
        const sortedByPrice = [...pool].sort((a, b) => Math.abs(a.price - targetPrice) - Math.abs(b.price - targetPrice));
        const comparePair = sortedByPrice.slice(0, 2);

        const recommendations = [...pool]
            .sort((a, b) => Math.abs(a.price - budget) - Math.abs(b.price - budget))
            .slice(0, 4);

        let winner = 'Your Laptop';
        let bestScore = result.totalScore;
        comparePair.forEach(item => {
            if (item.score > bestScore) {
                bestScore = item.score;
                winner = item.name;
            }
        });

        return { comparePair, recommendations, winner };
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 4. SOFTWARE & GAMING FPS PREDICTION ENGINE (Calibrated to 0–100 Scores)
    // ═════════════════════════════════════════════════════════════════════════

    const SOFTWARE_PROFILES = {
        professional: [
            { name: 'Adobe Premiere Pro',  icon: 'video',        req: { cpu: 62, gpu: 45, ram: 52 }, macBoost: 1.24, tasks: ['4K Timeline: ', 'Render / Export: '] },
            { name: 'Blender 3D',          icon: 'box',          req: { cpu: 60, gpu: 55, ram: 52 }, macBoost: 1.05, tasks: ['Viewport Perf: ', 'Cycles Render: '] },
            { name: 'AutoCAD / SolidWorks',icon: 'settings',     req: { cpu: 55, gpu: 42, ram: 48 }, macBoost: 0.85, tasks: ['2D Drafting: ', '3D Modeling: '] },
            { name: 'Adobe Photoshop',     icon: 'image',        req: { cpu: 45, gpu: 25, ram: 46 }, macBoost: 1.18, tasks: ['RAW Editing: ', 'Heavy Filters: '] },
            { name: 'Android Studio',      icon: 'smartphone',   req: { cpu: 58, gpu: 15, ram: 56 }, macBoost: 1.15, tasks: ['Gradle Build: ', 'Emulator: '] },
            { name: 'VS Code / Jupyter',   icon: 'code',         req: { cpu: 36, gpu: 10, ram: 40 }, macBoost: 1.15, tasks: ['Code Indexing: ', 'Local Server: '] },
            { name: 'PyTorch / Local LLMs',icon: 'brain',        req: { cpu: 52, gpu: 60, ram: 62 }, macBoost: 1.08, tasks: ['Model Training: ', 'Inference Speed: '] },
            { name: 'Unreal Engine 5',     icon: 'monitor-play', req: { cpu: 68, gpu: 70, ram: 64 }, macBoost: 0.78, tasks: ['Level Viewport: ', 'Shader Compile: '] }
        ],
        gaming: [
            { name: 'Cyberpunk 2077',         icon: 'gamepad-2', cat: 'AAA Open World', req: { cpu: 58, gpu: 64, ram: 50 }, baseFps: 68,  macFactor: 0.58 },
            { name: 'Red Dead Redemption 2',  icon: 'gamepad-2', cat: 'AAA Open World', req: { cpu: 52, gpu: 56, ram: 46 }, baseFps: 74,  macFactor: 0.55 },
            { name: 'GTA VI (Projected)',     icon: 'gamepad-2', cat: 'AAA Open World', req: { cpu: 72, gpu: 76, ram: 62 }, baseFps: 48,  macFactor: 0.40 },
            { name: 'Black Myth: Wukong',     icon: 'gamepad-2', cat: 'AAA Action RPG', req: { cpu: 60, gpu: 68, ram: 52 }, baseFps: 62,  macFactor: 0.55 },
            { name: 'Valorant',               icon: 'crosshair', cat: 'Esports FPS',    req: { cpu: 35, gpu: 20, ram: 32 }, baseFps: 240, macFactor: 0 }, // Riot Vanguard not on macOS
            { name: 'CS2 (Counter-Strike 2)', icon: 'crosshair', cat: 'Esports FPS',    req: { cpu: 46, gpu: 36, ram: 38 }, baseFps: 185, macFactor: 0.68 },
            { name: 'Apex Legends',           icon: 'crosshair', cat: 'Battle Royale',  req: { cpu: 48, gpu: 42, ram: 40 }, baseFps: 144, macFactor: 0.0 }, // Anti-cheat unsupported on macOS
            { name: 'Call of Duty: Warzone',  icon: 'crosshair', cat: 'Battle Royale',  req: { cpu: 56, gpu: 54, ram: 48 }, baseFps: 105, macFactor: 0.0 },
            { name: 'Forza Horizon 5',        icon: 'car',       cat: 'Racing',         req: { cpu: 48, gpu: 48, ram: 44 }, baseFps: 95,  macFactor: 0.55 },
            { name: 'Hogwarts Legacy',        icon: 'wand',      cat: 'AAA RPG',        req: { cpu: 55, gpu: 58, ram: 54 }, baseFps: 66,  macFactor: 0.58 },
            { name: 'Minecraft (Shaders)',    icon: 'box',       cat: 'Simulation',     req: { cpu: 42, gpu: 42, ram: 40 }, baseFps: 95,  macFactor: 0.95 },
            { name: 'The Sims 4',             icon: 'users',     cat: 'Simulation',     req: { cpu: 28, gpu: 16, ram: 28 }, baseFps: 144, macFactor: 1.15 }
        ]
    };

    function predictSoftwareAndGames(result, resSel = '1080p', preSel = 'High') {
        const c = result.components;
        const isApple = result.platform === 'MacBook';

        const resMul = resSel === '4K' ? 0.39 : (resSel === '1440p' ? 0.67 : 1.0);
        const preMul = preSel === 'Ultra' ? 0.74 : (preSel === 'Medium' ? 1.26 : (preSel === 'Low' ? 1.48 : 1.0));

        const professional = SOFTWARE_PROFILES.professional.map(app => {
            const cpuRatio = c.cpu.score / app.req.cpu;
            const gpuRatio = c.gpu.score / app.req.gpu;
            const ramRatio = c.ram.score / app.req.ram;

            let minRatio = Math.min(cpuRatio, gpuRatio, ramRatio);
            const avgRatio = (cpuRatio + gpuRatio + ramRatio) / 3;
            let blended = minRatio * 0.65 + avgRatio * 0.35;
            if (isApple) blended *= app.macBoost;

            const appScore = Math.min(100, Math.max(12, Math.round(blended * 82)));
            let tier;
            if (appScore >= 85) tier = { label: 'Excellent', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-400/10', border: 'border-green-300 dark:border-green-400/20', t1: '🟢 Smooth', t2: '🟢 Fast' };
            else if (appScore >= 65) tier = { label: 'Good', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-400/10', border: 'border-yellow-300 dark:border-yellow-400/20', t1: '🟡 Good', t2: '🟡 OK' };
            else if (appScore >= 45) tier = { label: 'Average', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-400/10', border: 'border-orange-300 dark:border-orange-400/20', t1: '🟠 Usable', t2: '🟠 Slow' };
            else tier = { label: 'Poor', color: 'text-red-600 dark:text-red-500', bg: 'bg-red-100 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20', t1: '🔴 Poor', t2: '🔴 Heavy' };

            return { ...app, score: appScore, tier };
        });

        const gaming = SOFTWARE_PROFILES.gaming.map(game => {
            if (isApple && game.macFactor === 0) {
                return {
                    ...game,
                    fps: 0,
                    isPlayable: false,
                    tier: { label: 'Not Supported', color: 'text-slate-500 dark:text-neutral-500', bg: 'bg-slate-200 dark:bg-neutral-800', border: 'border-slate-300 dark:border-neutral-700' }
                };
            }

            const gpuWeightRatio = c.gpu.score / game.req.gpu;
            const cpuWeightRatio = c.cpu.score / game.req.cpu;
            const ramWeightRatio = c.ram.score / game.req.ram;

            let minRatio = Math.min(gpuWeightRatio, cpuWeightRatio, ramWeightRatio);
            let combined = (gpuWeightRatio * 0.58 + cpuWeightRatio * 0.27 + ramWeightRatio * 0.15) * 0.5 + minRatio * 0.5;
            if (isApple) combined *= game.macFactor;

            const fps = Math.max(10, Math.min(480, Math.round(combined * game.baseFps * resMul * preMul)));

            let tier;
            if (fps >= 60) tier = { label: 'Smooth', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-400/10', border: 'border-green-300 dark:border-green-400/20' };
            else if (fps >= 40) tier = { label: 'Playable', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-400/10', border: 'border-yellow-300 dark:border-yellow-400/20' };
            else tier = { label: 'Struggles', color: 'text-red-600 dark:text-red-500', bg: 'bg-red-100 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20' };

            return { ...game, fps, isPlayable: true, tier };
        });

        return {
            subtext: isApple
                ? 'Estimated Apple Silicon performance (Metal native / Rosetta 2 & Game Porting Toolkit compatibility).'
                : 'Estimated performance derived from 3DMark Time Spy, Geekbench 6, RAM bandwidth, and TGP calculations.',
            professional,
            gaming
        };
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 5. MAIN BACKEND DISPATCHER
    // ═════════════════════════════════════════════════════════════════════════

    function analyze(rawFormData, isPro = false) {
        const formData = normalizeInput(rawFormData);
        const isAppleSilicon = formData.cpuBrand === 'Apple';

        const MacEngine = root.LapScoreMacEngine || (typeof require === 'function' ? require('./macbook-scoring-engine.js') : null);
        const WinEngine = root.LapScoreWindowsEngine || (typeof require === 'function' ? require('./windows-scoring-engine.js') : null);

        let result;
        if (isAppleSilicon) {
            if (!MacEngine) throw new Error('LapScoreMacEngine module is not loaded.');
            result = MacEngine.calculate(formData, isPro);
        } else {
            if (!WinEngine) throw new Error('LapScoreWindowsEngine module is not loaded.');
            result = WinEngine.calculate(formData, isPro);
        }

        const price = parseInt(formData.laptopPrice) || 0;
        const budget = parseInt(formData.userBudget) || 75000;
        const market = getMarketComparison(result, price, budget, isAppleSilicon);
        const idealSpecs = getIdealSpecs(budget, isAppleSilicon);
        const predictions = predictSoftwareAndGames(result, '1080p', 'High');

        return {
            ...result,
            inputSummary: formData,
            market,
            idealSpecs,
            predictions,
            backendMetadata: {
                routerVersion: '3.0.0',
                routedEngine: result.metadata.engineName,
                platform: result.platform
            }
        };
    }

    const api = {
        analyze,
        predictSoftwareAndGames,
        getIdealSpecs,
        getMarketComparison,
        MARKET_CATALOG_2026,
        version: '3.0.0'
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    if (root) root.LapScoreBackend = api;

})(typeof window !== 'undefined' ? window : globalThis);
