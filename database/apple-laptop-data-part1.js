/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Apple MacBook Database — Part 1
 * Complete Specifications · MacBook Air Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on Apple's product lines.
 *
 * NOTE: Apple uses Apple Silicon (M-series) SoCs with unified memory architecture.
 *       There are NO dedicated GPUs — all GPU cores are integrated into the SoC.
 *       RAM is also unified (shared between CPU and GPU on the same die).
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL — Apple Silicon
    // ═══════════════════════════════════════════════════════════════════════════
    const CPU = {
        // ── Apple A-Series (MacBook Neo) ──
        'a18pro':     { cpuBrand:'Apple', cpuFamily:'A-Series',       cpuGeneration:'A18 Pro',  cpuSuffix:'No Suffix', totalCores:6,  totalThreads:6,  tdpWatts:10, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'5-core GPU' },

        // ── Intel (legacy MacBook models) ──
        'ci5-2467m':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'2nd Gen',  cpuSuffix:'M',    totalCores:2,  totalThreads:4,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 3000' },
        'ci5-3210m':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'3rd Gen',  cpuSuffix:'M',    totalCores:2,  totalThreads:4,  tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 4000' },
        'ci7-3520m':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'3rd Gen',  cpuSuffix:'M',    totalCores:2,  totalThreads:4,  tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 4000' },
        'ci7-4770hq': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'4th Gen',  cpuSuffix:'HQ',   totalCores:4,  totalThreads:8,  tdpWatts:47, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus',intGpuModel:'Iris Pro 5200' },
        'ci5-5250u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'5th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 6000' },
        'ci5-5350u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'5th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 6000' },
        'ci5-7360u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'7th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 640' },
        'ci5-8210y':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'8th Gen',  cpuSuffix:'Y',    totalCores:2,  totalThreads:4,  tdpWatts:7,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 617' },
        'ci5-8257u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'8th Gen',  cpuSuffix:'U',    totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 645' },
        'ci5-8259u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'8th Gen',  cpuSuffix:'U',    totalCores:4,  totalThreads:8,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 655' },
        'ci3-1000ng4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',  cpuGeneration:'10th Gen', cpuSuffix:'NG4',  totalCores:2,  totalThreads:4,  tdpWatts:9,  intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci5-1030ng7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'10th Gen', cpuSuffix:'NG7',  totalCores:4,  totalThreads:8,  tdpWatts:10, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci5-1038ng7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',  cpuGeneration:'10th Gen', cpuSuffix:'NG7',  totalCores:4,  totalThreads:8,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci7-4578u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'4th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris',     intGpuModel:'Iris Graphics 5100' },
        'ci7-5557u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'5th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris',     intGpuModel:'Iris Graphics 6100' },
        'ci7-5650u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'5th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 6000' },
        'ci7-6567u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'6th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris',     intGpuModel:'Iris Graphics 550' },
        'ci7-7660u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'7th Gen',  cpuSuffix:'U',    totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 640' },
        'ci7-7700hq': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'7th Gen',  cpuSuffix:'HQ',   totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 630' },
        'ci7-7820hq': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'7th Gen',  cpuSuffix:'HQ',   totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 630' },
        'ci7-8559u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'8th Gen',  cpuSuffix:'U',    totalCores:4,  totalThreads:8,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 655' },
        'ci7-8750h':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'8th Gen',  cpuSuffix:'H',    totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci7-8850h':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'8th Gen',  cpuSuffix:'H',    totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci7-9750h':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'9th Gen',  cpuSuffix:'H',    totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci7-1060ng7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'10th Gen', cpuSuffix:'NG7',  totalCores:4,  totalThreads:8,  tdpWatts:10, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci7-1068ng7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'10th Gen', cpuSuffix:'NG7',  totalCores:4,  totalThreads:8,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci9-8950hk': { cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'8th Gen',  cpuSuffix:'HK',   totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci9-9880h':  { cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'9th Gen',  cpuSuffix:'H',    totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci9-9980hk': { cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'9th Gen',  cpuSuffix:'HK',   totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'cm1-1200':   { cpuBrand:'Intel', cpuFamily:'Intel Core m',   cpuGeneration:'6th Gen',  cpuSuffix:'Y',    totalCores:2,  totalThreads:4,  tdpWatts:5,  intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 515' },
        'cm3-6y30':   { cpuBrand:'Intel', cpuFamily:'Intel Core m3',  cpuGeneration:'6th Gen',  cpuSuffix:'Y',    totalCores:2,  totalThreads:4,  tdpWatts:4.5,intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 515' },
        'cm3-7y32':   { cpuBrand:'Intel', cpuFamily:'Intel Core m3',  cpuGeneration:'7th Gen',  cpuSuffix:'Y',    totalCores:2,  totalThreads:4,  tdpWatts:4.5,intGpuBrand:'Intel', intGpuFamily:'Intel HD',       intGpuModel:'HD Graphics 615' },
        'ci3-8100b':  { cpuBrand:'Intel', cpuFamily:'Intel Core i3',  cpuGeneration:'8th Gen',  cpuSuffix:'B',    totalCores:2,  totalThreads:4,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus 645' },

        // ── Apple M1 Family ──
        'm1':         { cpuBrand:'Apple', cpuFamily:'M1',             cpuGeneration:'M1',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'8-core GPU' },
        'm1-7gpu':    { cpuBrand:'Apple', cpuFamily:'M1',             cpuGeneration:'M1',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'7-core GPU' },
        'm1pro-8c':   { cpuBrand:'Apple', cpuFamily:'M1 Pro',         cpuGeneration:'M1',       cpuSuffix:'Pro',  totalCores:8,  totalThreads:8,  tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'14-core GPU' },
        'm1pro-10c':  { cpuBrand:'Apple', cpuFamily:'M1 Pro',         cpuGeneration:'M1',       cpuSuffix:'Pro',  totalCores:10, totalThreads:10, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'16-core GPU' },
        'm1max-10c':  { cpuBrand:'Apple', cpuFamily:'M1 Max',         cpuGeneration:'M1',       cpuSuffix:'Max',  totalCores:10, totalThreads:10, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'32-core GPU' },
        'm1max-24g':  { cpuBrand:'Apple', cpuFamily:'M1 Max',         cpuGeneration:'M1',       cpuSuffix:'Max',  totalCores:10, totalThreads:10, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'24-core GPU' },

        // ── Apple M2 Family ──
        'm2':         { cpuBrand:'Apple', cpuFamily:'M2',             cpuGeneration:'M2',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'10-core GPU' },
        'm2-8gpu':    { cpuBrand:'Apple', cpuFamily:'M2',             cpuGeneration:'M2',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'8-core GPU' },
        'm2pro-10c':  { cpuBrand:'Apple', cpuFamily:'M2 Pro',         cpuGeneration:'M2',       cpuSuffix:'Pro',  totalCores:10, totalThreads:10, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'16-core GPU' },
        'm2pro-12c':  { cpuBrand:'Apple', cpuFamily:'M2 Pro',         cpuGeneration:'M2',       cpuSuffix:'Pro',  totalCores:12, totalThreads:12, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'19-core GPU' },
        'm2max-12c':  { cpuBrand:'Apple', cpuFamily:'M2 Max',         cpuGeneration:'M2',       cpuSuffix:'Max',  totalCores:12, totalThreads:12, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'38-core GPU' },
        'm2max-30g':  { cpuBrand:'Apple', cpuFamily:'M2 Max',         cpuGeneration:'M2',       cpuSuffix:'Max',  totalCores:12, totalThreads:12, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'30-core GPU' },

        // ── Apple M3 Family ──
        'm3':         { cpuBrand:'Apple', cpuFamily:'M3',             cpuGeneration:'M3',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'10-core GPU' },
        'm3-8gpu':    { cpuBrand:'Apple', cpuFamily:'M3',             cpuGeneration:'M3',       cpuSuffix:'Base', totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'8-core GPU' },
        'm3pro-11c':  { cpuBrand:'Apple', cpuFamily:'M3 Pro',         cpuGeneration:'M3',       cpuSuffix:'Pro',  totalCores:11, totalThreads:11, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'14-core GPU' },
        'm3pro-12c':  { cpuBrand:'Apple', cpuFamily:'M3 Pro',         cpuGeneration:'M3',       cpuSuffix:'Pro',  totalCores:12, totalThreads:12, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'18-core GPU' },
        'm3max-14c':  { cpuBrand:'Apple', cpuFamily:'M3 Max',         cpuGeneration:'M3',       cpuSuffix:'Max',  totalCores:14, totalThreads:14, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'30-core GPU' },
        'm3max-16c':  { cpuBrand:'Apple', cpuFamily:'M3 Max',         cpuGeneration:'M3',       cpuSuffix:'Max',  totalCores:16, totalThreads:16, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'40-core GPU' },

        // ── Apple M4 Family ──
        'm4':         { cpuBrand:'Apple', cpuFamily:'M4',             cpuGeneration:'M4',       cpuSuffix:'Base', totalCores:10, totalThreads:10, tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'10-core GPU' },
        'm4-8gpu':    { cpuBrand:'Apple', cpuFamily:'M4',             cpuGeneration:'M4',       cpuSuffix:'Base', totalCores:10, totalThreads:10, tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'8-core GPU' },
        'm4pro-12c':  { cpuBrand:'Apple', cpuFamily:'M4 Pro',         cpuGeneration:'M4',       cpuSuffix:'Pro',  totalCores:12, totalThreads:12, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'16-core GPU' },
        'm4pro-14c':  { cpuBrand:'Apple', cpuFamily:'M4 Pro',         cpuGeneration:'M4',       cpuSuffix:'Pro',  totalCores:14, totalThreads:14, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'20-core GPU' },
        'm4max-14c':  { cpuBrand:'Apple', cpuFamily:'M4 Max',         cpuGeneration:'M4',       cpuSuffix:'Max',  totalCores:14, totalThreads:14, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'32-core GPU' },
        'm4max-16c':  { cpuBrand:'Apple', cpuFamily:'M4 Max',         cpuGeneration:'M4',       cpuSuffix:'Max',  totalCores:16, totalThreads:16, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'40-core GPU' },

        // ── Apple M5 Family ──
        'm5':         { cpuBrand:'Apple', cpuFamily:'M5',             cpuGeneration:'M5',       cpuSuffix:'Base', totalCores:10, totalThreads:10, tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'10-core GPU' },
        'm5-8gpu':    { cpuBrand:'Apple', cpuFamily:'M5',             cpuGeneration:'M5',       cpuSuffix:'Base', totalCores:10, totalThreads:10, tdpWatts:15, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'8-core GPU' },
        'm5pro':      { cpuBrand:'Apple', cpuFamily:'M5 Pro',         cpuGeneration:'M5',       cpuSuffix:'Pro',  totalCores:14, totalThreads:14, tdpWatts:30, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'18-core GPU' },
        'm5max':      { cpuBrand:'Apple', cpuFamily:'M5 Max',         cpuGeneration:'M5',       cpuSuffix:'Max',  totalCores:16, totalThreads:16, tdpWatts:40, intGpuBrand:'Apple', intGpuFamily:'Apple GPU',  intGpuModel:'40-core GPU' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    // Apple Silicon uses only integrated GPUs. Legacy Intel MacBook Pros had
    // dedicated AMD Radeon GPUs.
    const DGPU = {
        'r9-m370x':  { gpuBrand:'AMD', gpuFamily:'AMD Radeon R9',       gpuModel:'Radeon R9 M370X',  vramGb:2,  vramType:'GDDR5' },
        'r5-m460':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 450',   vramGb:2,  vramType:'GDDR5' },
        'r5-m555':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 555',   vramGb:2,  vramType:'GDDR5' },
        'r5-555x':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 555X',  vramGb:4,  vramType:'GDDR5' },
        'r5-560':    { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 560',   vramGb:4,  vramType:'GDDR5' },
        'r5-560x':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 560X',  vramGb:4,  vramType:'GDDR5' },
        'r5-5300m':  { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 5300M', vramGb:4,  vramType:'GDDR6' },
        'r5-5500m':  { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 5500M', vramGb:4,  vramType:'GDDR6' },
        'r5-5500m8': { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro',      gpuModel:'Radeon Pro 5500M', vramGb:8,  vramType:'GDDR6' },
        'rvega16':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro Vega', gpuModel:'Radeon Pro Vega 16',vramGb:4, vramType:'HBM2'  },
        'rvega20':   { gpuBrand:'AMD', gpuFamily:'AMD Radeon Pro Vega', gpuModel:'Radeon Pro Vega 20',vramGb:4, vramType:'HBM2'  },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL — Apple Retina Displays
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        // MacBook 12-inch
        'd12-retina-ips-60':       { sizeInches:12.0,  resolutionLabel:'Retina (2304×1440)',          panelType:'IPS',      refreshRateHz:60  },
        // MacBook Air 11-inch
        'd11-wxga-tn-60':          { sizeInches:11.6,  resolutionLabel:'HD (1366×768)',               panelType:'TN',       refreshRateHz:60  },
        // MacBook Air 13-inch (non-Retina legacy)
        'd13-wxga-tn-60':          { sizeInches:13.3,  resolutionLabel:'WXGA+ (1440×900)',            panelType:'TN',       refreshRateHz:60  },
        // MacBook Pro 13-inch Non-Retina (A1278)
        'd13-nonretina-ips-60':    { sizeInches:13.3,  resolutionLabel:'HD (1280×800)',               panelType:'IPS',      refreshRateHz:60  },
        // MacBook Air 13-inch Retina
        'd13-retina-ips-60':       { sizeInches:13.3,  resolutionLabel:'Retina (2560×1600)',          panelType:'IPS',      refreshRateHz:60  },
        // MacBook Air 13.6" Liquid Retina
        'd136-liqretina-ips-60':   { sizeInches:13.6,  resolutionLabel:'Liquid Retina (2560×1664)',   panelType:'IPS',      refreshRateHz:60  },
        // MacBook Air 15.3" Liquid Retina
        'd153-liqretina-ips-60':   { sizeInches:15.3,  resolutionLabel:'Liquid Retina (2880×1864)',   panelType:'IPS',      refreshRateHz:60  },
        // MacBook Pro 13-inch Retina
        'd13-retina-pro-ips-60':   { sizeInches:13.3,  resolutionLabel:'Retina (2560×1600)',          panelType:'IPS',      refreshRateHz:60  },
        // MacBook Pro 13.3" Liquid Retina
        'd133-liqretina-ips-60':   { sizeInches:13.3,  resolutionLabel:'Liquid Retina (2560×1600)',   panelType:'IPS',      refreshRateHz:60  },
        // MacBook Pro 14.2" Liquid Retina XDR
        'd142-liqretxdr-miniled':  { sizeInches:14.2,  resolutionLabel:'Liquid Retina XDR (3024×1964)', panelType:'Mini LED', refreshRateHz:120 },
        // MacBook Pro 15.4" Retina
        'd154-retina-ips-60':      { sizeInches:15.4,  resolutionLabel:'Retina (2880×1800)',          panelType:'IPS',      refreshRateHz:60  },
        // MacBook Pro 16.0" Retina
        'd16-retina-ips-60':       { sizeInches:16.0,  resolutionLabel:'Retina (3072×1920)',          panelType:'IPS',      refreshRateHz:60  },
        // MacBook Pro 16.2" Liquid Retina XDR
        'd162-liqretxdr-miniled':  { sizeInches:16.2,  resolutionLabel:'Liquid Retina XDR (3456×2234)', panelType:'Mini LED', refreshRateHz:120 },
        // MacBook Neo 13-inch (Liquid Retina 2408×1506 IPS 60Hz)
        'd13-neo-ips-60':          { sizeInches:13.0,  resolutionLabel:'Liquid Retina (2408×1506)',   panelType:'IPS',      refreshRateHz:60  },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY → CATEGORY MAP
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        'MacBook Air':            'Ultrabook',
        'MacBook Air 11-inch':    'Ultrabook',
        'MacBook Air 12-inch':    'Not Applicable',
        'MacBook Air 13-inch':    'Ultrabook',
        'MacBook Air 15-inch':    'Ultrabook',
        'MacBook Pro':            'Professional',
        'MacBook Pro 13-inch':    'Professional',
        'MacBook Pro 14-inch':    'Professional',
        'MacBook Pro 15-inch':    'Professional',
        'MacBook Pro 16-inch':    'Professional',
        'MacBook':                'Consumer',
        'MacBook 12-inch':        'Consumer',
        'MacBook Retina':         'Consumer',
        'MacBook Pro Retina':     'Professional',
        'MacBook Air Retina':     'Ultrabook',
        'MacBook Neo':            'Consumer',
        'Other MacBook':          'Other',
        'Unknown / Not Sure':     'Other',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5A. MODEL DEFINITIONS — MacBook Air Families
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════
    const MODELS = {

        // ── MacBook Air (umbrella — current / recent models) ──
        'MacBook Air': [
            ['A2337',              'm1-7gpu',    null,      'd13-retina-ips-60',     8,  'Unified', 256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.29, 92900,  0],
            ['A2681',              'm2-8gpu',    null,      'd136-liqretina-ips-60', 8,  'Unified', 256,  'Gen 4 NVMe', 52.6, 'Aluminum', 1.24, 114900, 0],
            ['A3113',              'm3-8gpu',    null,      'd136-liqretina-ips-60', 8,  'Unified', 256,  'Gen 4 NVMe', 52.6, 'Aluminum', 1.24, 114900, 0],
            ['A3114',              'm3',         null,      'd153-liqretina-ips-60', 8,  'Unified', 256,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 134900, 0],
            ['A3240',              'm4-8gpu',    null,      'd136-liqretina-ips-60', 16, 'Unified', 256,  'Gen 4 NVMe', 53.8, 'Aluminum', 1.24, 99900,  0],
            ['A3241',              'm4',         null,      'd153-liqretina-ips-60', 16, 'Unified', 256,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 124900, 0],
            ['MacBook Air M5 13',  'm5-8gpu',    null,      'd136-liqretina-ips-60', 16, 'Unified', 512,  'Gen 4 NVMe', 53.8, 'Aluminum', 1.24, 119900, 0],
        ],

        // ── MacBook Air 11-inch ──
        'MacBook Air 11-inch': [
            ['A1370',              'ci5-2467m',  null,      'd11-wxga-tn-60',        4,  'DDR3',    128,  'SATA SSD',   35.0, 'Aluminum', 1.08, 64900,  0],
            ['A1465',              'ci5-5250u',  null,      'd11-wxga-tn-60',        4,  'DDR3',    128,  'Gen 3 NVMe', 38.0, 'Aluminum', 1.08, 69900,  0],
        ],

        // ── MacBook Air 13-inch ──
        'MacBook Air 13-inch': [
            ['A1466',              'ci5-5350u',  null,      'd13-wxga-tn-60',        8,  'DDR3',    128,  'Gen 3 NVMe', 54.0, 'Aluminum', 1.35, 69900,  0],
            ['A1932',              'ci5-8210y',  null,      'd13-retina-ips-60',     8,  'LPDDR3',  256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.25, 99900,  0],
            ['A2179',              'ci3-1000ng4',null,      'd13-retina-ips-60',     8,  'LPDDR4X', 256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.29, 92900,  0],
            ['A2337',              'm1-7gpu',    null,      'd13-retina-ips-60',     8,  'Unified', 256,  'Gen 3 NVMe', 49.9, 'Aluminum', 1.29, 92900,  0],
            ['A2681',              'm2-8gpu',    null,      'd136-liqretina-ips-60', 8,  'Unified', 256,  'Gen 4 NVMe', 52.6, 'Aluminum', 1.24, 114900, 0],
            ['A3113',              'm3-8gpu',    null,      'd136-liqretina-ips-60', 8,  'Unified', 256,  'Gen 4 NVMe', 52.6, 'Aluminum', 1.24, 114900, 0],
            ['A3240',              'm4-8gpu',    null,      'd136-liqretina-ips-60', 16, 'Unified', 256,  'Gen 4 NVMe', 53.8, 'Aluminum', 1.24, 99900,  0],
            ['MacBook Air M5 13',  'm5-8gpu',    null,      'd136-liqretina-ips-60', 16, 'Unified', 512,  'Gen 4 NVMe', 53.8, 'Aluminum', 1.24, 119900, 0],
        ],

        // ── MacBook Air 15-inch ──
        'MacBook Air 15-inch': [
            ['A2941',              'm2',         null,      'd153-liqretina-ips-60',  8,  'Unified', 256,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 134900, 0],
            ['A3114',              'm3',         null,      'd153-liqretina-ips-60',  8,  'Unified', 256,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 134900, 0],
            ['A3241',              'm4',         null,      'd153-liqretina-ips-60', 16,  'Unified', 256,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 124900, 0],
            ['MacBook Air M5 15',  'm5',         null,      'd153-liqretina-ips-60', 16,  'Unified', 512,  'Gen 4 NVMe', 66.5, 'Aluminum', 1.51, 144900, 0],
        ],
    };

    // Export to window for subsequent parts
    window._APPLEDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS };

})();

