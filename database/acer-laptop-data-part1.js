/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Acer Laptop Database — Part 1
 * Complete Specifications · Aspire Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on Acer's product lines.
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
        'pn100':     { cpuBrand:'Intel', cpuFamily:'Intel Processor N-Series', cpuGeneration:'Alder Lake-N', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' },

        // ── Intel Core i3 ──
        'ci3-1005g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1115g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'11th Gen',   cpuSuffix:'G4', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1215u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1315u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1305u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:5,  totalThreads:6,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-10110u':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'10th Gen',   cpuSuffix:'U',  totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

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
        'ci5-10210u':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-10300h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-9300h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'9th Gen',    cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci5-8300h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci5-8250u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },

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
        'ci7-10750h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },
        'ci7-9750h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'9th Gen',    cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 630' },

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
        'r5-3500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 3000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 8' },
        'r5-3550h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 3000', cpuSuffix:'H',  totalCores:4,  totalThreads:8,  tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 8' },
        'r5-4500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 4000', cpuSuffix:'U',  totalCores:6,  totalThreads:6,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-4600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 4000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5625u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-6600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7520u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },
        'r5-7530u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-7535hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7640u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-7640hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-8540u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',            cpuGeneration:'Ryzen 8000', cpuSuffix:'U',  totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 740M' },

        // ── AMD Ryzen 7 ──
        'r7-4700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 4000', cpuSuffix:'U',  totalCores:8,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-4800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 4000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 5000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 5000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-6800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 6000', cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7730u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7735hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 680M' },
        'r7-7840u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'U',  totalCores:8,  totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-7840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8845hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',            cpuGeneration:'Ryzen 8000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen 9 ──
        'r9-5900hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 5000', cpuSuffix:'HX', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-7845hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HX', totalCores:12, totalThreads:24, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r9-7940hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',            cpuGeneration:'Ryzen 7000', cpuSuffix:'HS', totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen AI ──
        'rai7-350':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 7',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:8, totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 860M' },
        'rai9-365':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 9',         cpuGeneration:'Ryzen AI 300', cpuSuffix:'No Suffix', totalCores:10, totalThreads:20, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 880M' },

        // ── MediaTek (Chromebook) ──
        'mt8183':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 500',  cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G72 MP3' },
        'mt8186':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 520',  cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G52 MC2' },
        'mt8195':    { cpuBrand:'MediaTek', cpuFamily:'MediaTek Kompanio', cpuGeneration:'Kompanio 1380', cpuSuffix:'No Suffix', totalCores:8, totalThreads:8, tdpWatts:8, intGpuBrand:'ARM', intGpuFamily:'ARM Mali', intGpuModel:'Mali-G57 MC5' },

        // ── Qualcomm ──
        'sdxp8':     { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:8,  totalThreads:8,  tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxe':      { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Elite', cpuGeneration:'Snapdragon X', cpuSuffix:'Elite', totalCores:12, totalThreads:12, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DGPU = {
        'gtx1050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1050',         vramGb:4,  vramType:'GDDR5' },
        'gtx1050ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1050 Ti',      vramGb:4,  vramType:'GDDR5' },
        'gtx1650':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650',         vramGb:4,  vramType:'GDDR6' },
        'gtx1650ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650 Ti',      vramGb:4,  vramType:'GDDR6' },
        'gtx1660ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1660 Ti',      vramGb:6,  vramType:'GDDR6' },
        'rtx2060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2060',         vramGb:6,  vramType:'GDDR6' },
        'rtx2070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070',         vramGb:8,  vramType:'GDDR6' },
        'rtx2080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2080',         vramGb:8,  vramType:'GDDR6' },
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
        'rtx5070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5070',         vramGb:8,  vramType:'GDDR7' },
        'rtx5080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'mx250':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 250',           vramGb:2,  vramType:'GDDR5' },
        'mx350':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 350',           vramGb:2,  vramType:'GDDR5' },
        'mx550':     { gpuBrand:'NVIDIA', gpuFamily:'GeForce MX',              gpuModel:'MX 550',           vramGb:2,  vramType:'GDDR6' },
        'rx560x':    { gpuBrand:'AMD',    gpuFamily:'Radeon RX 500',           gpuModel:'Radeon RX 560X',   vramGb:4,  vramType:'GDDR5' },
        'rx6500m':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 6000M',         gpuModel:'RX 6500M',         vramGb:4,  vramType:'GDDR6' },
        'rx6600m':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 6000M',         gpuModel:'RX 6600M',         vramGb:8,  vramType:'GDDR6' },
        'rx6700m':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 6000M',         gpuModel:'RX 6700M',         vramGb:10, vramType:'GDDR6' },
        'rx7600s':   { gpuBrand:'AMD',    gpuFamily:'Radeon RX 7000S',         gpuModel:'RX 7600S',         vramGb:8,  vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        'd11-hd-tn-60':      { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd11-hd-ips-60':     { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'IPS',      refreshRateHz:60  },
        'd13-fhd-ips-60':    { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd13-fhd-ips-120':   { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:120 },
        'd13-wuxga-ips-60':  { sizeInches:13.3, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd13-2k-ips-120':    { sizeInches:13.3, resolutionLabel:'2K (1440p)',     panelType:'IPS',      refreshRateHz:120 },
        'd14-hd-tn-60':      { sizeInches:14.0, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd14-fhd-tn-60':     { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'TN',       refreshRateHz:60  },
        'd14-fhd-ips-60':    { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd14-fhd-ips-144':   { sizeInches:14.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd14-wuxga-ips-60':  { sizeInches:14.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd14-wuxga-ips-120': { sizeInches:14.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:120 },
        'd14-28k-oled-90':   { sizeInches:14.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:90  },
        'd14-28k-oled-120':  { sizeInches:14.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:120 },
        'd14-wqxga-ips-120': { sizeInches:14.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:120 },
        'd14-wqhd-ips-165':  { sizeInches:14.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd15-hd-tn-60':      { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'TN',       refreshRateHz:60  },
        'd15-hd-ips-60':     { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'IPS',      refreshRateHz:60  },
        'd15-fhd-tn-60':     { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'TN',       refreshRateHz:60  },
        'd15-fhd-ips-60':    { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd15-fhd-ips-120':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:120 },
        'd15-fhd-ips-144':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd15-fhd-ips-165':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd15-wuxga-ips-60':  { sizeInches:15.6, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd15-wuxga-ips-165': { sizeInches:15.6, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:165 },
        'd15-wqhd-ips-165':  { sizeInches:15.6, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd16-fhd-ips-60':    { sizeInches:16.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd16-fhd-ips-165':   { sizeInches:16.0, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd16-wuxga-ips-60':  { sizeInches:16.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:60  },
        'd16-wuxga-ips-165': { sizeInches:16.0, resolutionLabel:'WUXGA (1200p)',  panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-165': { sizeInches:16.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-240': { sizeInches:16.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:240 },
        'd16-28k-oled-120':  { sizeInches:16.0, resolutionLabel:'2.8K OLED',      panelType:'OLED',     refreshRateHz:120 },
        'd16-wqhd-ips-165':  { sizeInches:16.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd16-wqhd-ips-240':  { sizeInches:16.0, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:240 },
        'd17-fhd-ips-60':    { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:60  },
        'd17-fhd-ips-144':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:144 },
        'd17-fhd-ips-165':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',      refreshRateHz:165 },
        'd17-wqhd-ips-165':  { sizeInches:17.3, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:165 },
        'd17-wqhd-ips-240':  { sizeInches:17.3, resolutionLabel:'WQHD (1440p)',   panelType:'IPS',      refreshRateHz:240 },
        'd18-wqxga-ips-165': { sizeInches:18.0, resolutionLabel:'WQXGA (1600p)',  panelType:'IPS',      refreshRateHz:165 },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY → CATEGORY MAP
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        // Aspire families
        'Aspire':                'Mainstream',
        'Aspire 3':              'Budget',
        'Aspire 5':              'Mainstream',
        'Aspire 7':              'Performance',
        'Aspire Go':             'Budget',
        'Aspire Vero':           'Sustainable',
        'Aspire Spin':           '2-in-1',
        'Aspire Lite':           'Budget',
        'Aspire One':            'Budget',
        // Swift families
        'Swift':                 'Premium Ultrabook',
        'Swift Go':              'Premium Ultrabook',
        'Swift Edge':            'Premium Ultrabook',
        'Swift X':               'Creator',
        'Swift Air':             'Premium Ultrabook',
        'Swift Spin':            '2-in-1',
        'Swift Pro':             'Premium Ultrabook',
        // Nitro families
        'Nitro':                 'Gaming',
        'Nitro 5':               'Gaming Budget',
        'Nitro 16':              'Gaming',
        'Nitro 17':              'Gaming',
        'Nitro V':               'Gaming Budget',
        'Nitro V 15':            'Gaming Budget',
        'Nitro V 16':            'Gaming Budget',
        // Predator families
        'Predator':              'Gaming Premium',
        'Predator Helios':       'Gaming Premium',
        'Predator Helios Neo':   'Gaming',
        'Predator Triton':       'Gaming Premium',
        'Predator Triton Neo':   'Gaming',
        'Predator Helios 300':   'Gaming Premium',
        'Predator Helios 500':   'Gaming Premium',
        // TravelMate families
        'TravelMate':            'Business',
        'TravelMate P Series':   'Business',
        'TravelMate X Series':   'Business Premium',
        'TravelMate Spin':       'Business 2-in-1',
        'TravelMate B Series':   'Business Budget',
        // Extensa families
        'Extensa':               'Budget',
        'Extensa 15':            'Budget',
        'Extensa 14':            'Budget',
        // Chromebook families
        'Chromebook':            'Chromebook',
        'Chromebook Spin':       'Chromebook 2-in-1',
        'Chromebook 315':        'Chromebook',
        'Chromebook 514':        'Chromebook',
        'Chromebook 516':        'Chromebook',
        'Chromebook Plus':       'Chromebook',
        // Other families
        'Vero':                  'Sustainable',
        'Chromebook Vero':       'Chromebook',
        'Acer One':              'Budget',
        'Acer One 14':           'Budget',
        'TravelLite':            'Budget',
        'Spin':                  '2-in-1',
        'Spin 3':                '2-in-1',
        'Spin 5':                '2-in-1',
        'Spin 7':                '2-in-1 Premium',
        'Switch':                '2-in-1',
        'Enduro':                'Rugged',
        'Enduro Urban':          'Rugged',
        'Ferrari':               'Legacy',
        'Gateway':               'Budget',
        'Other':                 'Other',
        'Unknown / Not Sure':    'Other',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5A. MODEL DEFINITIONS — Aspire Families
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════
    const MODELS = {

        // ── Aspire (umbrella) ──
        'Aspire': [
            ['A314',               'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.45, 42990,  0],
            ['A315',               'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.70, 39990,  0],
            ['A515',               'ci5-1335u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.80, 44990,  0],
            ['A715',               'ci5-12450h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 2.15, 64990,  75],
            ['A317',               'ci5-1335u', null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 2.20, 44990,  0],
        ],

        // ── Aspire 3 ──
        'Aspire 3': [
            ['A315-24P',           'r5-7520u',  null,      'd15-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 50, 'Plastic', 1.78, 32990,  0],
            ['A315-44P',           'r5-7530u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Plastic', 1.78, 36990,  0],
            ['A315-58',            'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 1.78, 38990,  0],
            ['A317-54',            'ci5-1335u', null,      'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Plastic', 2.20, 42990,  0],
        ],

        // ── Aspire 5 ──
        'Aspire 5': [
            ['A515-45',            'r5-5500u',  null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Mixed',   1.76, 42990,  0],
            ['A515-56',            'ci5-1135g7',null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 50, 'Mixed',   1.76, 44990,  0],
            ['A515-57',            'ci5-1235u', null,      'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.76, 47990,  0],
            ['A515-58',            'ci5-1335u', null,      'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.76, 52990,  0],
        ],

        // ── Aspire 7 ──
        'Aspire 7': [
            ['A715-42G',           'r5-5500u',  'rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 2.15, 59990,  75],
            ['A715-43G',           'r5-5625u',  'rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 2.15, 62990,  75],
            ['A715-74G',           'ci5-9300h', 'gtx1650', 'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 48, 'Plastic', 2.15, 54990,  50],
            ['A715-76G',           'ci5-12450h','rtx3050', 'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 48, 'Plastic', 2.15, 64990,  75],
        ],

        // ── Aspire Go ──
        'Aspire Go': [
            ['AG14',               'r3-7320u',  null,      'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic', 1.40, 27990,  0],
            ['AG15',               'r3-7320u',  null,      'd15-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 42, 'Plastic', 1.76, 29990,  0],
            ['AG17',               'pn200',     null,      'd17-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 42, 'Plastic', 2.10, 27990,  0],
        ],

        // ── Aspire Vero ──
        'Aspire Vero': [
            ['AV14',               'ci5-1335u', null,      'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Recycled Plastic', 1.44, 54990,  0],
            ['AV15',               'ci5-1335u', null,      'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Recycled Plastic', 1.80, 52990,  0],
            ['AV16',               'cu5-125h',  null,      'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 65, 'Recycled Plastic', 1.90, 64990,  0],
        ],

        // ── Aspire Spin ──
        'Aspire Spin': [
            ['Spin 3',             'ci5-1335u', null,      'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 50, 'Mixed',   1.50, 49990,  0],
            ['Spin 5',             'ci7-1355u', null,      'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.24, 74990,  0],
            ['Spin 14',            'cu5-125h',  null,      'd14-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 65, 'Aluminum', 1.30, 84990,  0],
        ],

        // ── Aspire Lite ──
        'Aspire Lite': [
            ['AL14',               'r3-7320u',  null,      'd14-fhd-ips-60',    8,  'LPDDR5',  512,  'Gen 3 NVMe', 50, 'Plastic', 1.40, 28990,  0],
            ['AL15',               'ci3-1215u', null,      'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 50, 'Plastic', 1.78, 29990,  0],
            ['AL16',               'pn200',     null,      'd16-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 50, 'Plastic', 1.90, 27990,  0],
        ],

        // ── Aspire One ──
        'Aspire One': [
            ['10',                 'cn4020',    null,      'd11-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       32, 'Plastic', 1.20, 14990,  0],
            ['11',                 'cn4500',    null,      'd11-hd-ips-60',     4,  'DDR4',    128,  'eMMC',       36, 'Plastic', 1.30, 17990,  0],
            ['CloudBook',          'cn4020',    null,      'd14-hd-tn-60',      4,  'DDR4',    64,   'eMMC',       38, 'Plastic', 1.50, 16990,  0],
        ],
    };

    // Export to window for subsequent parts
    window._ACERDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS };

})();

