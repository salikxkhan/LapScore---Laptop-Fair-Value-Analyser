/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Dell Laptop Database — Part 1
 * Complete Specifications · 50+ Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on Dell's product lines.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const CPU = {
        // ── Intel Celeron / Pentium / Processor ──
        'cn4000':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake', cpuSuffix:'No Suffix', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 600' },
        'cn4020':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake Refresh', cpuSuffix:'No Suffix', totalCores:2, totalThreads:2, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 600' },
        'pn200':     { cpuBrand:'Intel', cpuFamily:'Intel Processor N-Series', cpuGeneration:'Alder Lake-N', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' },

        // ── Intel Core i3 ──
        'ci3-1005g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1115g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'11th Gen',   cpuSuffix:'G4', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1215u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1315u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i5 ──
        'ci5-7200u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'7th Gen',    cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci5-8250u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci5-8265u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci5-8300h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci5-1035g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-1035g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'G4', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci5-10210u':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-10300h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-1135g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-11400h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-1235u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1240p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-12450h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-12500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1335u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1340p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-13420h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-13500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },

        // ── Intel Core i7 ──
        'ci7-7500u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'7th Gen',    cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci7-8565u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci7-8650u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci7-8750h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'8th Gen',    cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci7-9750h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'9th Gen',    cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci7-10510u':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-10750h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-10875h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-1165g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-11370h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-11800h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-1255u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1260p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-12700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-12800h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1355u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1360p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13620h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:10, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-13700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:16, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-14700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:20, totalThreads:28, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i9 ──
        'ci9-9980hk':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'9th Gen',    cpuSuffix:'HK', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci9-10885h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-10980hk':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'10th Gen',   cpuSuffix:'HK', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-11950h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-12900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-12900hk':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'12th Gen',   cpuSuffix:'HK', totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-13950hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-14900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core Ultra ──
        'cu5-125h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:14, totalThreads:18, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-125u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-225v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 130V' },
        'cu7-155h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-155u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-255h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'H', totalCores:16, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-258v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 140V' },
        'cu9-185h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu9-275hx': { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'HX',totalCores:24, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },

        // ── Intel Xeon ──
        'xw-2286m':  { cpuBrand:'Intel', cpuFamily:'Intel Xeon',      cpuGeneration:'9th Gen',    cpuSuffix:'M',   totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD P630' },

        // ── AMD ──
        'r3-3200u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 3' },
        'r5-3500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 8' },
        'r5-4500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 4000', cpuSuffix:'U',  totalCores:6,  totalThreads:6,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-4600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 4000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-6600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7530u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-7535hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7640hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-230':    { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 200',  cpuSuffix:'No Suffix', totalCores:6, totalThreads:12, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 760M' },
        'r7-3700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon RX Vega 10' },
        'r7-5700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-6800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7730u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r9-5900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',          cpuGeneration:'Ryzen 5000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-7945hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:16, totalThreads:32, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },

        // ── Qualcomm ──
        'sdxp8':     { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:8,  totalThreads:8,  tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxp10':    { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:10, totalThreads:10, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxe':      { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Elite', cpuGeneration:'Snapdragon X', cpuSuffix:'Elite', totalCores:12, totalThreads:12, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DGPU = {
        'gtx1050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1050',         vramGb:4,  vramType:'GDDR5' },
        'gtx1050ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1050 Ti',      vramGb:4,  vramType:'GDDR5' },
        'gtx1060mq': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1060 Max-Q',   vramGb:6,  vramType:'GDDR5' },
        'gtx1660ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1660 Ti',      vramGb:6,  vramType:'GDDR6' },
        'rtx2060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2060',         vramGb:6,  vramType:'GDDR6' },
        'rtx2070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070',         vramGb:8,  vramType:'GDDR6' },
        'rtx2070mq': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070 Max-Q',   vramGb:8,  vramType:'GDDR6' },
        'rtx2070s':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070 SUPER',   vramGb:8,  vramType:'GDDR6' },
        'rtx2080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2080',         vramGb:8,  vramType:'GDDR6' },
        'rtx2080s':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2080 SUPER',   vramGb:8,  vramType:'GDDR6' },
        'rtx3050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3050',         vramGb:4,  vramType:'GDDR6' },
        'rtx3050ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3050 Ti',      vramGb:4,  vramType:'GDDR6' },
        'rtx3060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3060',         vramGb:6,  vramType:'GDDR6' },
        'rtx3070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3070',         vramGb:8,  vramType:'GDDR6' },
        'rtx3070ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3070 Ti',      vramGb:8,  vramType:'GDDR6' },
        'rtx3080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3080',         vramGb:8,  vramType:'GDDR6' },
        'rtx3080ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3080 Ti',      vramGb:16, vramType:'GDDR6' },
        'rtx4050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4050',         vramGb:6,  vramType:'GDDR6' },
        'rtx4060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4060',         vramGb:8,  vramType:'GDDR6' },
        'rtx4070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4070',         vramGb:8,  vramType:'GDDR6' },
        'rtx4080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4080',         vramGb:12, vramType:'GDDR6' },
        'rtx4090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4090',         vramGb:16, vramType:'GDDR6' },
        'rtx5070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5070',         vramGb:8,  vramType:'GDDR7' },
        'rtx5080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'rtx5090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5090',         vramGb:24, vramType:'GDDR7' },
        'rtxa1000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional', gpuModel:'RTX A1000',        vramGb:4,  vramType:'GDDR6' },
        'rtxa2000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional', gpuModel:'RTX A2000',        vramGb:4,  vramType:'GDDR6' },
        'rtxa3000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional', gpuModel:'RTX A3000',        vramGb:6,  vramType:'GDDR6' },
        'rtxa4000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional', gpuModel:'RTX A4000',        vramGb:8,  vramType:'GDDR6' },
        'rtxa5500':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional', gpuModel:'RTX A5500',        vramGb:16, vramType:'GDDR6' },
        'qp2000':    { gpuBrand:'NVIDIA', gpuFamily:'Quadro',                  gpuModel:'Quadro P2000',     vramGb:4,  vramType:'GDDR5' },
        'rx5600m':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 5000M',         gpuModel:'RX 5600M',         vramGb:6,  vramType:'GDDR6' },
        'rx6700m':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 6000M',         gpuModel:'RX 6700M',         vramGb:10, vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        'd11-hd-tn-60':      { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'TN',   refreshRateHz:60  },
        'd11-hd-ips-60':     { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd13-fhd-ips-60':    { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd13-4k-ips-60':     { sizeInches:13.4, resolutionLabel:'4K',            panelType:'IPS',  refreshRateHz:60  },
        'd13-fhdp-ips-60':   { sizeInches:13.4, resolutionLabel:'FHD (1080p)',   panelType:'IPS',  refreshRateHz:60  },
        'd13-wuxga-ips-60':  { sizeInches:13.4, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd13-wuxga-ips-120': { sizeInches:13.4, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd13-3k-oled-60':    { sizeInches:13.4, resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:60  },
        'd13-3k-oled-120':   { sizeInches:13.4, resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd14-hd-ips-60':     { sizeInches:14,   resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-ips-60':    { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-tn-60':     { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'TN',   refreshRateHz:60  },
        'd14-wuxga-ips-60':  { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd14-wuxga-ips-120': { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd14-qhd-ips-60':    { sizeInches:14.5, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:60  },
        'd14-3k-oled-120':   { sizeInches:14,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd15-hd-ips-60':     { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-60':    { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-120':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:120 },
        'd15-fhd-ips-144':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd15-fhd-ips-165':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:165 },
        'd15-fhd-oled-60':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'OLED', refreshRateHz:60  },
        'd15-qhd-ips-120':   { sizeInches:15.6, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:120 },
        'd15-qhd-ips-240':   { sizeInches:15.6, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:240 },
        'd15-3k-oled-120':   { sizeInches:15.6, resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd15-4k-oled-60':    { sizeInches:15.6, resolutionLabel:'4K',            panelType:'OLED', refreshRateHz:60  },
        'd16-wuxga-ips-60':  { sizeInches:16,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd16-wuxga-ips-120': { sizeInches:16,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd16-fhd-ips-165':   { sizeInches:16,   resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:165 },
        'd16-qhd-ips-165':   { sizeInches:16,   resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
        'd16-qhd-ips-240':   { sizeInches:16,   resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:240 },
        'd16-3k-oled-120':   { sizeInches:16,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd17-fhd-ips-60':    { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd17-fhd-ips-144':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd17-fhd-ips-360':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:360 },
        'd17-qhd-ips-165':   { sizeInches:17.3, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
        'd18-fhd-ips-165':   { sizeInches:18,   resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:165 },
        'd18-qhd-ips-165':   { sizeInches:18,   resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY CATEGORY DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        'Dell':                     'Mainstream',
        'Dell Essential':           'Budget',
        'Dell Plus':                'Mid-Range',
        'Dell Premium':             'Premium',
        'Inspiron':                 'Mainstream',
        'Inspiron 3000':            'Budget',
        'Inspiron 5000':            'Mid-Range',
        'Inspiron 7000':            'Premium',
        'Inspiron 2-in-1':          'Convertible',
        'XPS':                      'Ultra-Premium',
        'XPS 13':                   'Ultra-Premium',
        'XPS 14':                   'Ultra-Premium',
        'XPS 15':                   'Ultra-Premium',
        'XPS 16':                   'Ultra-Premium',
        'XPS 17':                   'Ultra-Premium',
        'G Series':                 'Entry Gaming',
        'G15':                      'Entry Gaming',
        'G16':                      'Entry Gaming',
        'Alienware':                'Flagship Gaming',
        'Alienware Aurora':         'Flagship Gaming',
        'Alienware m Series':       'Gaming',
        'Alienware x Series':       'Gaming Thin',
        'Alienware Area-51':        'Flagship Gaming',
        'Alienware 16':             'Flagship Gaming',
        'Latitude':                 'Business',
        'Latitude 3000':            'Business Budget',
        'Latitude 5000':            'Business Mid-Range',
        'Latitude 7000':            'Business Premium',
        'Latitude 9000':            'Business Flagship',
        'Latitude 2-in-1':          'Business Convertible',
        'Latitude Rugged':          'Rugged',
        'Precision':                'Workstation',
        'Precision Mobile Workstation': 'Workstation',
        'Precision 3000':           'Workstation Entry',
        'Precision 5000':           'Workstation Mid-Range',
        'Precision 7000':           'Workstation Premium',
        'Precision 9000':           'Workstation Flagship',
        'Dell Pro':                 'Business',
        'Dell Pro 3':               'Business Budget',
        'Dell Pro 5':               'Business Mid-Range',
        'Dell Pro 7':               'Business Premium',
        'Dell Pro Max':             'Business Performance',
        'Dell Pro Max Plus':        'Business Performance',
        'Dell Pro Max Premium':     'Business Flagship',
        'Vostro':                   'Business Mainstream',
        'Vostro 3000':              'Business Budget',
        'Vostro 5000':              'Business Mid-Range',
        'Vostro 7000':              'Business Premium',
        'Chromebook':               'Chromebook',
        'Chromebook 3000':          'Chromebook',
        'Studio':                   'Multimedia',
        'Adamo':                    'Ultra-Thin',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5. MODEL DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]

    const MODELS = {

        // ── Dell (New 2024–2025 line) ──
        'Dell': [
            ['Dell 14 DC14250',  'cu5-125u',  null,       'd14-wuxga-ips-60',  8,  'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.48, 59990,  0],
            ['Dell 15 DC15250',  'cu5-125u',  null,       'd15-fhd-ips-60',    8,  'LPDDR5X', 512,  'Gen 4 NVMe', 54, 'Mixed',    1.63, 57990,  0],
            ['Dell 16 DC16250',  'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Mixed',    1.87, 69990,  0],
            ['Dell 16 DC16255',  'r5-230',    null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Mixed',    1.87, 64990,  0],
        ],

        // ── Dell Essential ──
        'Dell Essential': [
            ['Dell 14',          'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.48, 49990,  0],
            ['Dell 15',          'ci5-1335u', null,       'd15-fhd-ips-60',    8,  'DDR5',    512,  'Gen 4 NVMe', 54, 'Plastic',  1.63, 47990,  0],
            ['Dell 16',          'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 64, 'Plastic',  1.87, 52990,  0],
        ],

        // ── Dell Plus ──
        'Dell Plus': [
            ['Dell 14 Plus',     'cu5-125h',  null,       'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.44, 79990,  0],
            ['Dell 15 Plus',     'cu5-125h',  null,       'd15-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.60, 84990,  0],
            ['Dell 16 Plus',     'cu7-155h',  null,       'd16-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.85, 99990,  0],
        ],

        // ── Dell Premium ──
        'Dell Premium': [
            ['Dell 13 Premium',  'cu7-258v',  null,       'd13-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.19, 109990, 0],
            ['Dell 14 Premium',  'cu7-258v',  null,       'd14-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.37, 129990, 0],
            ['Dell 16 Premium',  'cu9-185h',  null,       'd16-3k-oled-120',   32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.82, 149990, 0],
        ],

        // ── Inspiron ──
        'Inspiron': [
            ['Inspiron 13 7000','ci7-1165g7', null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.20, 69990,  0],
            ['Inspiron 14 3000','ci3-1115g4', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.65, 35990,  0],
            ['Inspiron 14 5000','ci5-1235u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.54, 54990,  0],
            ['Inspiron 15 3000','ci3-1215u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  1.84, 33990,  0],
            ['Inspiron 15 5000','ci5-1235u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.69, 51990,  0],
            ['Inspiron 16 5000','ci5-1240p',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Mixed',    1.87, 62990,  0],
            ['Inspiron 17 7000','ci7-1255u',  null,       'd17-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Mixed',    2.35, 74990,  0],
        ],

        // ── Inspiron 3000 ──
        'Inspiron 3000': [
            ['14 3467',          'ci5-7200u', null,       'd14-hd-ips-60',     4,  'DDR4',    1000, 'SATA SSD',   42, 'Plastic',  1.96, 29990,  0],
            ['14 3480',          'ci5-8265u', null,       'd14-hd-ips-60',     4,  'DDR4',    1000, 'SATA SSD',   42, 'Plastic',  1.79, 32990,  0],
            ['14 3481',          'ci3-1005g1',null,       'd14-hd-ips-60',     4,  'DDR4',    1000, 'SATA SSD',   42, 'Plastic',  1.79, 28990,  0],
            ['15 3576',          'ci5-8250u', null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  2.13, 34990,  0],
            ['15 3583',          'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic',  2.03, 36990,  0],
        ],

        // ── Inspiron 5000 ──
        'Inspiron 5000': [
            ['13 5370',          'ci5-8250u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Aluminum', 1.40, 54990,  0],
            ['14 5480',          'ci5-8265u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Mixed',    1.48, 49990,  0],
            ['15 5584',          'ci5-8265u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Mixed',    1.82, 52990,  0],
            ['15 5593',          'ci5-1035g1',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Mixed',    1.83, 49990,  0],
            ['16 5620',          'ci5-1240p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.85, 62990,  0],
        ],

        // ── Inspiron 7000 ──
        'Inspiron 7000': [
            ['13 7370',          'ci7-8565u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Aluminum', 1.39, 64990,  0],
            ['14 7490',          'ci7-10510u',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.36, 72990,  0],
            ['15 7590',          'ci7-9750h', 'gtx1050',  'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 56, 'Aluminum', 1.59, 84990,  40],
            ['16 7620',          'ci7-1260p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Aluminum', 1.87, 79990,  0],
        ],

        // ── Inspiron 2-in-1 ──
        'Inspiron 2-in-1': [
            ['13 7373',          'ci5-8250u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Aluminum', 1.45, 62990,  0],
            ['14 5482',          'ci5-8265u', null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Mixed',    1.70, 54990,  0],
            ['14 5410',          'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 54, 'Mixed',    1.63, 59990,  0],
            ['16 7620',          'ci7-1260p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 64, 'Aluminum', 2.00, 82990,  0],
            ['16 7630',          'ci7-1360p', null,       'd16-wuxga-ips-60',  16, 'DDR5',    1000, 'Gen 4 NVMe', 64, 'Aluminum', 2.00, 89990,  0],
        ],
    };

    // Export for Part 2
    window._DELLDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: MODELS };

})();

