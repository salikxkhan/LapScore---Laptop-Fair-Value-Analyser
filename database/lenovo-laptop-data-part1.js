/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Lenovo Laptop Database — Part 1
 * Complete Specifications · IdeaPad Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on Lenovo's product lines.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const CPU = {
        // ── Intel Celeron / Pentium / Processor ──
        'cn4020':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake Refresh', cpuSuffix:'No Suffix', totalCores:2, totalThreads:2, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 600' },
        'cn4500':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn6000':    { cpuBrand:'Intel', cpuFamily:'Intel Pentium',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:4,  totalThreads:4,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn200':     { cpuBrand:'Intel', cpuFamily:'Intel Processor N-Series', cpuGeneration:'Alder Lake-N', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' },

        // ── Intel Core i3 ──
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
        'ci7-1165g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1255u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1260p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1355u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1360p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-12700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:16, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-14700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:20, totalThreads:28, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-11800h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-1365u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },

        // ── Intel Core i9 ──
        'ci9-12900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-14900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core Ultra ──
        'cu5-125h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:14, totalThreads:18, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-125u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-225v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 130V' },
        'cu7-155h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-155u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-258v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 140V' },
        'cu9-185h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },

        // ── AMD Athlon / Ryzen 3 ──
        'ath3050u':  { cpuBrand:'AMD',   cpuFamily:'AMD Athlon',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r3-3250u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 3' },
        'r3-5300u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r3-7320u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },
        'r3-7330u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },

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
        'r7-6800u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 6000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7730u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7735hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8845hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-7840u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen 9 ──
        'r9-5900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 5000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-6900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 6000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r9-7845hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:12, totalThreads:24, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-7945hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:16, totalThreads:32, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },

        // ── AMD Ryzen AI / Pro ──
        'rai7-350':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 7',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:8, totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 860M' },
        'rai9-365':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 9',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:10, totalThreads:20, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 880M' },
        'rp5-6650u': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5 Pro',        cpuGeneration:'Ryzen 6000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'rp7-6850u': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7 Pro',        cpuGeneration:'Ryzen 6000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },

        // ── MediaTek (Chromebook) ──
        'mt8183':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 500', cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G72 MP3' },
        'mt8186':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 520', cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G52 MC2' },

        // ── Qualcomm ──
        'sdxp8':     { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:8,  totalThreads:8,  tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxp10':    { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:10, totalThreads:10, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxe':      { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Elite', cpuGeneration:'Snapdragon X', cpuSuffix:'Elite', totalCores:12, totalThreads:12, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sd7cg2':    { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon 7c',      cpuGeneration:'Gen 2',        cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno 618' },

        // ── AMD Ryzen Z (Legion Go) ──
        'sdz1':      { cpuBrand:'AMD',   cpuFamily:'AMD Ryzen Z1',        cpuGeneration:'Ryzen Z1',    cpuSuffix:'No Suffix', totalCores:6, totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon Graphics' },
        'sdz1e':     { cpuBrand:'AMD',   cpuFamily:'AMD Ryzen Z1 Extreme',cpuGeneration:'Ryzen Z1',    cpuSuffix:'Extreme',   totalCores:8, totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 780M' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DGPU = {
        'gtx1050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1050',         vramGb:4,  vramType:'GDDR5' },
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
        'rtx4050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4050',         vramGb:6,  vramType:'GDDR6' },
        'rtx4060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4060',         vramGb:8,  vramType:'GDDR6' },
        'rtx4070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4070',         vramGb:8,  vramType:'GDDR6' },
        'rtx4080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4080',         vramGb:12, vramType:'GDDR6' },
        'rtx4090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4090',         vramGb:16, vramType:'GDDR6' },
        'rtx5070ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5070 Ti',      vramGb:12, vramType:'GDDR7' },
        'rtx5080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'mx450':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 450',           vramGb:2,  vramType:'GDDR6' },
        'mx550':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 550',           vramGb:2,  vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        'd8-wuxga-ips-144':  { sizeInches:8.8,  resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:144 },
        'd11-hd-tn-60':      { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'TN',   refreshRateHz:60  },
        'd11-hd-ips-60':     { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd13-fhd-ips-60':    { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd13-wuxga-ips-60':  { sizeInches:13.3, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd13-wuxga-ips-90':  { sizeInches:13.3, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:90  },
        'd13-25k-oled-60':   { sizeInches:13.3, resolutionLabel:'2.5K',          panelType:'OLED', refreshRateHz:60  },
        'd13-28k-oled-90':   { sizeInches:13.3, resolutionLabel:'2.8K',          panelType:'OLED', refreshRateHz:90  },
        'd13-4k-oled-60':    { sizeInches:13.3, resolutionLabel:'4K',            panelType:'OLED', refreshRateHz:60  },
        'd14-hd-ips-60':     { sizeInches:14,   resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-ips-60':    { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-tn-60':     { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'TN',   refreshRateHz:60  },
        'd14-wuxga-ips-60':  { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd14-wuxga-ips-90':  { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:90  },
        'd14-wuxga-ips-120': { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd14-wqxga-ips-60':  { sizeInches:14,   resolutionLabel:'WQXGA (2560x1600)', panelType:'IPS', refreshRateHz:60 },
        'd14-wqxga-ips-120': { sizeInches:14,   resolutionLabel:'WQXGA (2560x1600)', panelType:'IPS', refreshRateHz:120 },
        'd14-28k-oled-90':   { sizeInches:14,   resolutionLabel:'2.8K',          panelType:'OLED', refreshRateHz:90  },
        'd14-28k-oled-120':  { sizeInches:14,   resolutionLabel:'2.8K',          panelType:'OLED', refreshRateHz:120 },
        'd14-3k-oled-120':   { sizeInches:14,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd14-4k-oled-60':    { sizeInches:14,   resolutionLabel:'4K',            panelType:'OLED', refreshRateHz:60  },
        'd15-hd-ips-60':     { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-60':    { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-120':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:120 },
        'd15-fhd-ips-144':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd15-fhd-ips-165':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:165 },
        'd15-wuxga-ips-60':  { sizeInches:15.6, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd15-wuxga-ips-120': { sizeInches:15.6, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd15-wqhd-ips-165':  { sizeInches:15.6, resolutionLabel:'WQHD (2K)',     panelType:'IPS',  refreshRateHz:165 },
        'd15-3k-oled-120':   { sizeInches:15.6, resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd16-wuxga-ips-60':  { sizeInches:16,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd16-wuxga-ips-120': { sizeInches:16,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd16-wuxga-ips-165': { sizeInches:16,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:165 },
        'd16-wqxga-ips-120': { sizeInches:16,   resolutionLabel:'WQXGA (2560x1600)', panelType:'IPS', refreshRateHz:120 },
        'd16-wqxga-ips-165': { sizeInches:16,   resolutionLabel:'WQXGA (2560x1600)', panelType:'IPS', refreshRateHz:165 },
        'd16-wqxga-ips-240': { sizeInches:16,   resolutionLabel:'WQXGA (2560x1600)', panelType:'IPS', refreshRateHz:240 },
        'd16-3k-oled-120':   { sizeInches:16,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd16-32k-miniled-165':{ sizeInches:16,  resolutionLabel:'3.2K',          panelType:'Mini LED', refreshRateHz:165 },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY CATEGORY DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        'IdeaPad':               'Mainstream',
        'IdeaPad 1':             'Budget',
        'IdeaPad 3':             'Budget',
        'IdeaPad 5':             'Mid-Range',
        'IdeaPad Slim':          'Mid-Range',
        'IdeaPad Flex':          'Convertible',
        'IdeaPad Pro':           'Premium',
        'IdeaPad Gaming':        'Entry Gaming',
        'Yoga':                  'Premium',
        'Yoga Slim':             'Ultra-Premium',
        'Yoga Pro':              'Ultra-Premium',
        'Yoga 2-in-1':           'Convertible',
        'Yoga Book':             'Convertible',
        'Yoga C Series':         'Premium',
        'Yoga 6':                'Mid-Range',
        'Yoga 7':                'Premium',
        'Yoga 9':                'Ultra-Premium',
        'ThinkPad':              'Business',
        'ThinkPad E Series':     'Business Budget',
        'ThinkPad L Series':     'Business Mid-Range',
        'ThinkPad T Series':     'Business Premium',
        'ThinkPad X Series':     'Business Ultra',
        'ThinkPad X1':           'Business Flagship',
        'ThinkPad X1 Carbon':    'Business Flagship',
        'ThinkPad X1 Yoga':      'Business Convertible',
        'ThinkPad P Series':     'Workstation',
        'ThinkPad Z Series':     'Business Premium',
        'ThinkPad X13':          'Business Ultra',
        'ThinkPad E14':          'Business Budget',
        'ThinkPad E16':          'Business Budget',
        'ThinkBook':             'Business Mainstream',
        'ThinkBook 13':          'Business Mainstream',
        'ThinkBook 14':          'Business Mainstream',
        'ThinkBook 15':          'Business Mainstream',
        'ThinkBook 16':          'Business Mainstream',
        'ThinkBook Plus':        'Business Premium',
        'ThinkBook Yoga':        'Business Convertible',
        'Legion':                'Gaming',
        'Legion 5':              'Gaming',
        'Legion 7':              'Gaming Premium',
        'Legion 9':              'Gaming Flagship',
        'Legion Slim':           'Gaming Thin',
        'Legion Pro':            'Gaming Performance',
        'Legion Go':             'Gaming Handheld',
        'LOQ':                   'Entry Gaming',
        'LOQ 15':                'Entry Gaming',
        'LOQ 16':                'Entry Gaming',
        'LOQ Gaming':            'Entry Gaming',
        'Slim':                  'Mid-Range',
        'Slim 3':                'Mid-Range',
        'Slim 5':                'Mid-Range',
        'Slim 7':                'Premium',
        'Slim Pro':              'Premium',
        'V Series':              'Business Budget',
        'V14':                   'Business Budget',
        'V15':                   'Business Budget',
        'V17':                   'Business Budget',
        'Chromebook':            'Chromebook',
        'Chromebook Duet':       'Chromebook',
        'Chromebook Flex':       'Chromebook',
        'Chromebook IdeaPad':    'Chromebook',
        'ThinkPad Chromebook':   'Chromebook',
        'Flex':                  'Convertible',
        '300 Series':            'Budget',
        '500 Series':            'Mid-Range',
        '700 Series':            'Premium',
        'Essential':             'Budget',
        'Other':                 'Other',
        'Unknown / Not Sure':    'Other',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5. MODEL DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]

    const MODELS = {

        // ── IdeaPad (umbrella) ──
        'IdeaPad': [
            ['IdeaPad 1 14ADA7',   'r3-3250u',  null,       'd14-hd-ips-60',     8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.43, 28990,  0],
            ['IdeaPad 1 15ADA7',   'r3-3250u',  null,       'd15-hd-ips-60',     8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.63, 27990,  0],
            ['IdeaPad 3 14IAU7',   'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.43, 46990,  0],
            ['IdeaPad 3 15IAU7',   'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.63, 44990,  0],
            ['IdeaPad 5 14IAL7',   'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Mixed',    1.39, 54990,  0],
            ['IdeaPad 5 15IAL7',   'ci5-1235u', null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Mixed',    1.66, 57990,  0],
            ['IdeaPad 5 16IAL7',   'ci7-1255u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Aluminum', 1.87, 69990,  0],
        ],

        // ── IdeaPad 1 ──
        'IdeaPad 1': [
            ['14ADA7',             'r3-3250u',  null,       'd14-hd-ips-60',     8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.43, 28990,  0],
            ['14IGL7',             'cn4020',    null,       'd14-hd-ips-60',     4,  'DDR4',    128,  'eMMC',       38, 'Plastic',  1.40, 19990,  0],
            ['15ADA7',             'r3-3250u',  null,       'd15-hd-ips-60',     8,  'DDR4',    256,  'Gen 3 NVMe', 38, 'Plastic',  1.63, 27990,  0],
            ['15AMN7',             'r5-7520u',  null,       'd15-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic',  1.63, 34990,  0],
        ],

        // ── IdeaPad 3 ──
        'IdeaPad 3': [
            ['14IAU7',             'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.43, 46990,  0],
            ['15IAU7',             'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.63, 44990,  0],
            ['15ITL6',             'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 45, 'Plastic',  1.65, 41990,  0],
            ['15ALC6',             'r5-5500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 45, 'Plastic',  1.65, 39990,  0],
        ],

        // ── IdeaPad 5 ──
        'IdeaPad 5': [
            ['14IAL7',             'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 56, 'Mixed',    1.39, 54990,  0],
            ['15IAL7',             'ci5-1235u', null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 56, 'Mixed',    1.66, 57990,  0],
            ['15ARE05',            'r5-4500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 57, 'Mixed',    1.66, 49990,  0],
            ['16IAU7',             'ci7-1255u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 71, 'Mixed',    1.87, 69990,  0],
        ],

        // ── IdeaPad Slim ──
        'IdeaPad Slim': [
            ['Slim 3 14AMN8',     'r5-7520u',  null,       'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 47, 'Plastic',  1.37, 39990,  0],
            ['Slim 3 15IRH8',     'ci5-13420h',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 47, 'Plastic',  1.62, 44990,  0],
            ['Slim 5 14IRL8',     'ci7-1355u', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.39, 64990,  0],
            ['Slim 5 14IRU9',     'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 69990,  0],
            ['Slim 5 14Q8X9',     'sdxp8',     null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 74990,  0],
            ['Slim 5 15ARP10',    'rai7-350',  null,       'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.60, 72990,  0],
            ['Slim 5 15IRH9',     'cu5-125h',  null,       'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.60, 67990,  0],
            ['Slim 5 15IRU9',     'cu5-125u',  null,       'd15-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.60, 64990,  0],
        ],

        // ── IdeaPad Flex ──
        'IdeaPad Flex': [
            ['Flex 5 14ALC7',     'r5-5500u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 52, 'Mixed',    1.55, 54990,  0],
            ['Flex 5 14ABR8',     'r5-7530u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 52, 'Mixed',    1.55, 59990,  0],
            ['Flex 5 16IAU7',     'ci5-1235u', null,       'd16-wuxga-ips-60',  8,  'DDR4',    512,  'Gen 4 NVMe', 52, 'Mixed',    1.94, 64990,  0],
            ['Flex 5i 14ITL05',   'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 52, 'Mixed',    1.50, 52990,  0],
        ],

        // ── IdeaPad Pro ──
        'IdeaPad Pro': [
            ['Pro 5 14AHP9',      'r7-8845hs', null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 63, 'Aluminum', 1.39, 89990,  0],
            ['Pro 5 16AHP9',      'r7-8845hs', null,       'd16-3k-oled-120',   16, 'LPDDR5X', 512,  'Gen 4 NVMe', 84, 'Aluminum', 1.89, 99990,  0],
            ['Pro 5i 14IMH9',     'cu7-155h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 63, 'Aluminum', 1.39, 94990,  0],
            ['Pro 5i 16IMH9',     'cu7-155h',  null,       'd16-3k-oled-120',   16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 84, 'Aluminum', 1.89, 109990, 0],
        ],

        // ── IdeaPad Gaming ──
        'IdeaPad Gaming': [
            ['Gaming 3 15ACH6',   'r5-5600h',  'gtx1650',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 3 NVMe', 45, 'Plastic',  2.25, 54990,  50],
            ['Gaming 3 15ARH7',   'r5-6600h',  'rtx3050',  'd15-fhd-ips-120',   8,  'DDR5',    512,  'Gen 4 NVMe', 45, 'Plastic',  2.32, 64990,  60],
            ['Gaming 3 16ARH7',   'r5-6600h',  'rtx3050',  'd16-wuxga-ips-120', 8,  'DDR5',    512,  'Gen 4 NVMe', 60, 'Plastic',  2.40, 69990,  60],
            ['Gaming 3i 15IAH7',  'ci5-12500h','rtx3050',  'd15-fhd-ips-120',   8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  2.32, 62990,  60],
        ],
    };

    // Export for Part 2
    window._LENOVODB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS: MODELS };

})();

