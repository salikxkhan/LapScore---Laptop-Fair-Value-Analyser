/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ASUS Laptop Database — Part 1
 * Complete Specifications · Vivobook Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on ASUS's product lines.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const CPU = {
        // ── Intel Celeron / Pentium / Processor N ──
        'cn4020':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake Refresh', cpuSuffix:'No Suffix', totalCores:2, totalThreads:2, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 600' },
        'cn4500':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'cn5100':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:4,  totalThreads:4,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn6000':    { cpuBrand:'Intel', cpuFamily:'Intel Pentium',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:4,  totalThreads:4,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn200':     { cpuBrand:'Intel', cpuFamily:'Intel Processor N-Series', cpuGeneration:'Alder Lake-N', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' },

        // ── Intel Core i3 ──
        'ci3-1005g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1115g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'11th Gen',   cpuSuffix:'G4', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1215u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1315u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i5 ──
        'ci5-1035g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-1135g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1235u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1240p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1335u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1340p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-12450h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-12500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-13420h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-13500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-11300h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-11400h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i7 ──
        'ci7-1065g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci7-1165g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1255u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1260p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1355u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1360p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-12700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:16, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-14700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:20, totalThreads:28, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-11370h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-11800h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-10510u':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-10750h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },

        // ── Intel Core i9 ──
        'ci9-12900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-14900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-13980hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core Ultra ──
        'cu5-125h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:14, totalThreads:18, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-125u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-225v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 130V' },
        'cu7-155h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-155u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-258v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 140V' },
        'cu9-185h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-255h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'H', totalCores:16, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 140T' },
        'cu9-285hx': { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'HX',totalCores:24, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },

        // ── AMD Athlon / Ryzen 3 ──
        'ath3050u':  { cpuBrand:'AMD',   cpuFamily:'AMD Athlon',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r3-3250u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 3' },
        'r3-5300u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r3-7320u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },

        // ── AMD Ryzen 5 ──
        'r5-4500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 4000', cpuSuffix:'U',  totalCores:6,  totalThreads:6,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-4600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 4000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-6600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7520u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },
        'r5-7530u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-7535hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7640hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-8540u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 8000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 740M' },
        'r5-8645hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-5600u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-6500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 6000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },

        // ── AMD Ryzen 7 ──
        'r7-4700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 4000', cpuSuffix:'U',  totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-4800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 4000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5800u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-6800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-6800hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 6000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7730u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7735u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7735hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8845hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen 9 ──
        'r9-5900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 5000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-6900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 6000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r9-7845hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:12, totalThreads:24, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-7945hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:16, totalThreads:32, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },
        'r9-8945hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen AI ──
        'rai7-350':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 7',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:8, totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 860M' },
        'rai9-365':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 9',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:10, totalThreads:20, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 880M' },
        'rai9-hx370':{ cpuBrand:'AMD',   cpuFamily:'Ryzen AI 9',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'HX', totalCores:12, totalThreads:24, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 890M' },

        // ── MediaTek (Chromebook) ──
        'mt8183':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 500', cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G72 MP3' },
        'mt8186':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 520', cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G52 MC2' },

        // ── Qualcomm ──
        'sdxp8':     { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:8,  totalThreads:8,  tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxe':      { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Elite', cpuGeneration:'Snapdragon X', cpuSuffix:'Elite', totalCores:12, totalThreads:12, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },

        // ── AMD Ryzen Z (ROG Ally) ──
        'sdz1':      { cpuBrand:'AMD',   cpuFamily:'AMD Ryzen Z1',        cpuGeneration:'Ryzen Z1',    cpuSuffix:'No Suffix', totalCores:6, totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon Graphics' },
        'sdz1e':     { cpuBrand:'AMD',   cpuFamily:'AMD Ryzen Z1 Extreme',cpuGeneration:'Ryzen Z1',    cpuSuffix:'Extreme',   totalCores:8, totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 780M' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DGPU = {
        'gtx1650':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650',         vramGb:4,  vramType:'GDDR6' },
        'gtx1650ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650 Ti',      vramGb:4,  vramType:'GDDR6' },
        'gtx1660ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1660 Ti',      vramGb:6,  vramType:'GDDR6' },
        'rtx2050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2050',         vramGb:4,  vramType:'GDDR6' },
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
        'rtx5070ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5070 Ti',      vramGb:12, vramType:'GDDR7' },
        'rtx5080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'rtx5090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5090',         vramGb:24, vramType:'GDDR7' },
        'mx330':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 330',           vramGb:2,  vramType:'GDDR5' },
        'mx450':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 450',           vramGb:2,  vramType:'GDDR6' },
        'mx550':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 550',           vramGb:2,  vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        'd7-fhd-ips-120':    { sizeInches:7.0,  resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:120 },
        'd11-hd-tn-60':      { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd11-hd-ips-60':     { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'IPS',      refreshRateHz:60  },
        'd13-fhd-ips-60':    { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd13-fhd-oled-60':   { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'OLED',     refreshRateHz:60  },
        'd13-wuxga-ips-60':  { sizeInches:13.3, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd13-28k-oled-60':   { sizeInches:13.3, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:60  },
        'd13-28k-oled-90':   { sizeInches:13.3, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:90  },
        'd13-3k-oled-120':   { sizeInches:13.3, resolutionLabel:'3K OLED',        panelType:'OLED',     refreshRateHz:120 },
        'd14-hd-tn-60':      { sizeInches:14.0, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd14-fhd-tn-60':     { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'TN',       refreshRateHz:60  },
        'd14-fhd-ips-60':    { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd14-fhd-ips-144':   { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd14-fhd-oled-60':   { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'OLED',     refreshRateHz:60  },
        'd14-wuxga-ips-60':  { sizeInches:14.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd14-wuxga-ips-120': { sizeInches:14.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:120 },
        'd14-wqxga-ips-120': { sizeInches:14.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:120 },
        'd14-28k-oled-60':   { sizeInches:14.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:60  },
        'd14-28k-oled-90':   { sizeInches:14.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:90  },
        'd14-28k-oled-120':  { sizeInches:14.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:120 },
        'd14-3k-oled-120':   { sizeInches:14.0, resolutionLabel:'3K OLED',        panelType:'OLED',     refreshRateHz:120 },
        'd14-wqhd-ips-165':  { sizeInches:14.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd15-hd-tn-60':      { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd15-hd-ips-60':     { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'IPS',      refreshRateHz:60  },
        'd15-fhd-tn-60':     { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'TN',       refreshRateHz:60  },
        'd15-fhd-ips-60':    { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd15-fhd-ips-120':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:120 },
        'd15-fhd-ips-144':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd15-fhd-ips-165':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd15-fhd-oled-60':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'OLED',     refreshRateHz:60  },
        'd15-wuxga-ips-60':  { sizeInches:15.6, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd15-28k-oled-120':  { sizeInches:15.6, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:120 },
        'd15-3k-oled-120':   { sizeInches:15.6, resolutionLabel:'3K OLED',        panelType:'OLED',     refreshRateHz:120 },
        'd15-wqhd-ips-165':  { sizeInches:15.6, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd16-fhd-ips-60':    { sizeInches:16.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd16-fhd-ips-165':   { sizeInches:16.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd16-wuxga-ips-60':  { sizeInches:16.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd16-wuxga-ips-165': { sizeInches:16.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-165': { sizeInches:16.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-240': { sizeInches:16.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:240 },
        'd16-28k-oled-120':  { sizeInches:16.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:120 },
        'd16-3k-oled-120':   { sizeInches:16.0, resolutionLabel:'3K OLED',        panelType:'OLED',     refreshRateHz:120 },
        'd16-4k-oled-60':    { sizeInches:16.0, resolutionLabel:'4K OLED',        panelType:'OLED',     refreshRateHz:60  },
        'd16-wqhd-ips-165':  { sizeInches:16.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd16-wqhd-ips-240':  { sizeInches:16.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:240 },
        'd16-nebula-miniled':{ sizeInches:16.0, resolutionLabel:'WQXGA (1600p)',  panelType:'Mini LED', refreshRateHz:240 },
        'd17-fhd-ips-60':    { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd17-fhd-ips-144':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd17-fhd-ips-360':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:360 },
        'd17-wqhd-ips-240':  { sizeInches:17.3, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:240 },
        'd18-wqxga-ips-165': { sizeInches:18.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:165 },
        'd18-wqxga-ips-240': { sizeInches:18.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:240 },
        'd18-nebula-miniled':{ sizeInches:18.0, resolutionLabel:'WQXGA (1600p)',  panelType:'Mini LED', refreshRateHz:240 },
        'd17-fhd-ips-165':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd17-wqhd-ips-165':  { sizeInches:17.3, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY → CATEGORY MAP
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        // Vivobook families
        'Vivobook':              'Mainstream',
        'Vivobook Go':           'Budget',
        'Vivobook S':            'Premium Ultrabook',
        'Vivobook Pro':          'Creative',
        'Vivobook OLED':         'Mainstream',
        'Vivobook Flip':         '2-in-1',
        'Vivobook 13':           'Mainstream',
        'Vivobook 14':           'Mainstream',
        'Vivobook 15':           'Mainstream',
        'Vivobook 16':           'Mainstream',
        'Vivobook 17':           'Mainstream',
        // Zenbook families
        'Zenbook':               'Premium Ultrabook',
        'Zenbook S':             'Premium Ultrabook',
        'Zenbook Duo':           'Premium Ultrabook',
        'Zenbook Pro':           'Creative',
        'Zenbook Flip':          '2-in-1',
        'Zenbook Fold':          'Premium Ultrabook',
        'Zenbook A':             'Budget Ultrabook',
        'Zenbook 13':            'Premium Ultrabook',
        'Zenbook 14':            'Premium Ultrabook',
        'Zenbook 15':            'Premium Ultrabook',
        'Zenbook 16':            'Premium Ultrabook',
        // ROG families
        'ROG':                   'Gaming',
        'ROG Strix':             'Gaming',
        'ROG Strix G':           'Gaming',
        'ROG Strix SCAR':       'Gaming',
        'ROG Zephyrus':          'Gaming Ultrabook',
        'ROG Zephyrus G14':      'Gaming Ultrabook',
        'ROG Zephyrus G16':      'Gaming Ultrabook',
        'ROG Flow':              'Gaming 2-in-1',
        'ROG Flow X13':          'Gaming 2-in-1',
        'ROG Flow X16':          'Gaming 2-in-1',
        'ROG Ally':              'Gaming Handheld',
        // TUF families
        'TUF Gaming':            'Gaming Budget',
        'TUF Gaming A15':        'Gaming Budget',
        'TUF Gaming A16':        'Gaming Budget',
        'TUF Gaming F15':        'Gaming Budget',
        'TUF Gaming F16':        'Gaming Budget',
        'TUF Gaming F17':        'Gaming Budget',
        // ExpertBook families
        'ExpertBook':            'Business',
        'ExpertBook B Series':   'Business',
        'ExpertBook P Series':   'Business',
        'ExpertBook P5':         'Business',
        'ExpertBook B1':         'Business',
        'ExpertBook B3':         'Business',
        'ExpertBook B5':         'Business',
        'ExpertBook B9':         'Business Premium',
        // ProArt families
        'ProArt':                'Creator',
        'ProArt Studiobook':     'Creator',
        'ProArt P Series':       'Creator',
        'ProArt PX Series':      'Creator',
        'ProArt P16':            'Creator',
        // Chromebook families
        'Chromebook':            'Chromebook',
        'Chromebook Flip':       'Chromebook 2-in-1',
        'Chromebook CX':         'Chromebook',
        'Chromebook Detachable': 'Chromebook',
        // Legacy & Other
        'E Series':              'Budget',
        'X Series':              'Budget',
        'VivoBook Classic':      'Budget',
        'Other':                 'Other',
        'Unknown / Not Sure':    'Other',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5A. MODEL DEFINITIONS — Vivobook Families
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════
    const MODELS = {

        // ── Vivobook (umbrella) ──
        'Vivobook': [
            ['X1404',              'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.40, 46990,  0],
            ['X1502',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.70, 44990,  0],
            ['X1504',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.70, 47990,  0],
            ['X1605',              'ci5-1335u', null,      'd16-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.88, 49990,  0],
            ['M1502',              'r5-7530u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Plastic', 1.70, 42990,  0],
            ['M1605',              'r5-7530u',  null,      'd16-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Plastic', 1.88, 44990,  0],
        ],

        // ── Vivobook Go ──
        'Vivobook Go': [
            ['E1404',              'r3-7320u',  null,      'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic', 1.38, 32990,  0],
            ['E1504',              'r5-7520u',  null,      'd15-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic', 1.63, 36990,  0],
            ['E1404FA',            'r5-7520u',  null,      'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic', 1.38, 35990,  0],
        ],

        // ── Vivobook S ──
        'Vivobook S': [
            ['S14 OLED',           'cu7-155h',  null,      'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.39, 99990,  0],
            ['S15 OLED',           'cu7-155h',  null,      'd15-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.60, 104990, 0],
            ['S16 OLED',           'rai9-hx370',null,      'd16-3k-oled-120',   24, 'LPDDR5X', 1000, 'Gen 4 NVMe', 78, 'Aluminum', 1.85, 129990, 0],
            ['S5507',              'cu7-258v',  null,      'd15-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 75, 'Aluminum', 1.42, 109990, 0],
        ],

        // ── Vivobook Pro ──
        'Vivobook Pro': [
            ['14 OLED K3405',      'ci7-13700h','rtx3050', 'd14-28k-oled-90',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Mixed',   1.55, 89990,  40],
            ['15 OLED K6502',      'ci7-13700h','rtx4050', 'd15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Mixed',   1.80, 109990, 60],
            ['16 OLED K6602',      'ci7-13700h','rtx4050', 'd16-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 90, 'Mixed',   1.95, 119990, 75],
            ['16X OLED K6604',     'ci9-13900h','rtx4060', 'd16-3k-oled-120',   32, 'DDR5',    1000, 'Gen 4 NVMe', 90, 'Mixed',   2.00, 149990, 90],
        ],

        // ── Vivobook OLED ──
        'Vivobook OLED': [
            ['X1405',              'ci5-1340p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 50, 'Mixed',   1.40, 64990,  0],
            ['X1505',              'ci5-1340p', null,      'd15-28k-oled-120',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 50, 'Mixed',   1.70, 67990,  0],
            ['K3405',              'ci7-13700h','rtx3050', 'd14-28k-oled-90',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Mixed',   1.55, 89990,  40],
            ['K6502',              'ci7-13700h','rtx4050', 'd15-3k-oled-120',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Mixed',   1.80, 109990, 60],
        ],

        // ── Vivobook Flip ──
        'Vivobook Flip': [
            ['TP3402',             'ci5-1235u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.50, 54990,  0],
            ['TP470E',             'ci5-1135g7',null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Mixed',   1.50, 52990,  0],
            ['TP501',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.76, 57990,  0],
            ['TP412',              'ci3-1215u', null,      'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Mixed',   1.40, 42990,  0],
        ],

        // ── Vivobook 13 ──
        'Vivobook 13': [
            ['S3300',              'ci5-1135g7',null,      'd13-fhd-oled-60',   8,  'LPDDR4X', 512,  'Gen 3 NVMe', 50, 'Aluminum', 1.20, 64990,  0],
            ['X313',               'ci5-1135g7',null,      'd13-fhd-ips-60',    8,  'LPDDR4X', 512,  'Gen 3 NVMe', 50, 'Mixed',   1.20, 52990,  0],
            ['13 Slate OLED T3300','pn6000',    null,      'd13-fhd-oled-60',   4,  'LPDDR4X', 128,  'eMMC',       38, 'Mixed',   0.79, 37990,  0],
        ],

        // ── Vivobook 14 ──
        'Vivobook 14': [
            ['X1404',              'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.40, 46990,  0],
            ['X1405',              'ci5-1340p', null,      'd14-28k-oled-90',   16, 'LPDDR5',  512,  'Gen 4 NVMe', 50, 'Mixed',   1.40, 64990,  0],
            ['X1407QA',            'sdxp8',     null,      'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 70, 'Aluminum', 1.39, 72990,  0],
            ['M1405',              'r5-7530u',  null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 42, 'Plastic', 1.40, 41990,  0],
        ],

        // ── Vivobook 15 ──
        'Vivobook 15': [
            ['X1502',              'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.70, 44990,  0],
            ['X1504',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.70, 47990,  0],
            ['M1502',              'r5-7530u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Plastic', 1.70, 42990,  0],
            ['F1504',              'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 42, 'Plastic', 1.70, 45990,  0],
        ],

        // ── Vivobook 16 ──
        'Vivobook 16': [
            ['X1605',              'ci5-1335u', null,      'd16-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.88, 49990,  0],
            ['M1605',              'r5-7530u',  null,      'd16-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Plastic', 1.88, 44990,  0],
            ['K3605',              'ci7-13700h','rtx3050', 'd16-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Mixed',   2.00, 79990,  40],
        ],

        // ── Vivobook 17 ──
        'Vivobook 17': [
            ['X1704',              'ci5-1335u', null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 2.10, 49990,  0],
            ['X1702',              'ci5-1235u', null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 2.10, 47990,  0],
        ],
    };

    // Export to window for subsequent parts
    window._ASUSDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS };

})();

