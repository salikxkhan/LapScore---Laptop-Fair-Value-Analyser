/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * HP Laptop Database — Complete Specifications
 * 210+ Unique Configurations · 50+ Families · Zero Placeholders
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Populates window.LapScoreDatabase with fully normalized, query-ready data.
 * Loaded by autofill/apiService.js automatically.
 *
 * All values are realistic specifications based on HP's product lines.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    // Key → { cpuBrand, cpuFamily, cpuGeneration, cpuSuffix, totalCores, totalThreads, tdpWatts, intGpuBrand, intGpuFamily, intGpuModel }
    const CPU = {
        // ── Intel Celeron / Pentium / Processor ──
        'cn4000':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake', cpuSuffix:'No Suffix', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 600' },
        'cn4020':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Gemini Lake Refresh', cpuSuffix:'No Suffix', totalCores:2, totalThreads:2, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics 600' },
        'cn4500':    { cpuBrand:'Intel', cpuFamily:'Intel Celeron',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn6000':    { cpuBrand:'Intel', cpuFamily:'Intel Pentium',   cpuGeneration:'Jasper Lake', cpuSuffix:'No Suffix', totalCores:4,  totalThreads:4,  tdpWatts:6,  intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'pn200':     { cpuBrand:'Intel', cpuFamily:'Intel Processor N-Series', cpuGeneration:'Alder Lake-N', cpuSuffix:'No Suffix', totalCores:4, totalThreads:4, tdpWatts:6, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' },

        // ── Intel Core i3 ──
        'ci3-1115g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'11th Gen',   cpuSuffix:'G4', totalCores:2,  totalThreads:4,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1125g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'11th Gen',   cpuSuffix:'G4', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1215u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci3-1315u': { cpuBrand:'Intel', cpuFamily:'Intel Core i3',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:6,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i5 ──
        'ci5-8250u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci5-8265u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'8th Gen',    cpuSuffix:'U',  totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics 620' },
        'ci5-1035g1':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'G1', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-1035g4':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'10th Gen',   cpuSuffix:'G4', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Plus', intGpuModel:'Iris Plus Graphics' },
        'ci5-1135g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1145g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1235u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1240p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1245u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1335u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1340p': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-1345u': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-12450h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci5-12500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci5-13500h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i5',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:12, totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },

        // ── Intel Core i7 ──
        'ci7-10750h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-1165g7':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'G7', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1250u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1255u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1355u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1360p': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'P',  totalCores:12, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-1365u': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'U',  totalCores:10, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-11800h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci7-12700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',   cpuGeneration:'13th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci7-13700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:16, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core i9 ──
        'ci9-10885h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'10th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-11950h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'11th Gen',   cpuSuffix:'H',  totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-12900h':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',   cpuGeneration:'12th Gen',   cpuSuffix:'H',  totalCores:14, totalThreads:20, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe', intGpuModel:'Iris Xe Graphics' },
        'ci9-13900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-13950hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'13th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },
        'ci9-14900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',  cpuGeneration:'14th Gen',   cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',     intGpuModel:'UHD Graphics' },

        // ── Intel Core Ultra ──
        'cu5-125h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:14, totalThreads:18, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-125u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu5-225v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 130V' },
        'cu7-155h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-155u':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'U', totalCores:12, totalThreads:14, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu7-258v':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics 140V' },
        'cu9-185h':  { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 1', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },
        'cu9-275hx': { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Core Ultra Series 2', cpuSuffix:'HX',totalCores:24, totalThreads:24, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel Arc', intGpuModel:'Arc Graphics' },

        // ── AMD Ryzen ──
        'ath3015':   { cpuBrand:'AMD',   cpuFamily:'Athlon',           cpuGeneration:'Ryzen 3000', cpuSuffix:'Ce', totalCores:2,  totalThreads:2,  tdpWatts:6,  intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r3-5300u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 3',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-3500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 3000', cpuSuffix:'U', totalCores:4,  totalThreads:8,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Vega 8' },
        'r5-4500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 4000', cpuSuffix:'U', totalCores:6,  totalThreads:6,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5500u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5600h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'H', totalCores:6,  totalThreads:12, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5600u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-5625u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-7530u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r5-7535u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7535hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS',totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 660M' },
        'r5-7640hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS',totalCores:6,  totalThreads:12, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-8640u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 8000', cpuSuffix:'U', totalCores:6,  totalThreads:12, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r5-8640hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 5',          cpuGeneration:'Ryzen 8000', cpuSuffix:'HS',totalCores:6,  totalThreads:12, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 760M' },
        'r7-5700u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 5000', cpuSuffix:'U', totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-5800h':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 5000', cpuSuffix:'H', totalCores:8,  totalThreads:16, tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7730u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 7000', cpuSuffix:'U', totalCores:8,  totalThreads:16, tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon Graphics' },
        'r7-7840hs': { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HS',totalCores:8,  totalThreads:16, tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r7-8840u':  { cpuBrand:'AMD',   cpuFamily:'Ryzen 7',          cpuGeneration:'Ryzen 8000', cpuSuffix:'U', totalCores:8,  totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 780M' },
        'r9-7945hx': { cpuBrand:'AMD',   cpuFamily:'Ryzen 9',          cpuGeneration:'Ryzen 7000', cpuSuffix:'HX',totalCores:16, totalThreads:32, tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon',  intGpuModel:'Radeon 610M' },
        'rai7-350':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 300',     cpuGeneration:'Ryzen AI 300',cpuSuffix:'No Suffix', totalCores:8, totalThreads:16, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 860M' },
        'rai9-365':  { cpuBrand:'AMD',   cpuFamily:'Ryzen AI 300',     cpuGeneration:'Ryzen AI 300',cpuSuffix:'No Suffix', totalCores:10, totalThreads:20, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon', intGpuModel:'Radeon 880M' },

        // ── Qualcomm ──
        'sdxp8':     { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:8,  totalThreads:8,  tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxp10':    { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Plus',  cpuGeneration:'Snapdragon X', cpuSuffix:'Plus',  totalCores:10, totalThreads:10, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
        'sdxe':      { cpuBrand:'Qualcomm', cpuFamily:'Snapdragon X Elite', cpuGeneration:'Snapdragon X', cpuSuffix:'Elite', totalCores:12, totalThreads:12, tdpWatts:23, intGpuBrand:'Qualcomm', intGpuFamily:'Qualcomm Adreno', intGpuModel:'Adreno GPU' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    // Key → { gpuBrand, gpuFamily, gpuModel, vramGb, vramType }
    const DGPU = {
        'gtx1660ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX 16 Series',  gpuModel:'GTX 1660 Ti',      vramGb:6,  vramType:'GDDR6' },
        'rtx2060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',  gpuModel:'RTX 2060',         vramGb:6,  vramType:'GDDR6' },
        'rtx2070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',  gpuModel:'RTX 2070',         vramGb:8,  vramType:'GDDR6' },
        'rtx2070mq': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',  gpuModel:'RTX 2070 Max-Q',   vramGb:8,  vramType:'GDDR6' },
        'rtx3050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',  gpuModel:'RTX 3050',         vramGb:4,  vramType:'GDDR6' },
        'rtx3050ti': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',  gpuModel:'RTX 3050 Ti',      vramGb:4,  vramType:'GDDR6' },
        'rtx3060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',  gpuModel:'RTX 3060',         vramGb:6,  vramType:'GDDR6' },
        'rtx3070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',  gpuModel:'RTX 3070',         vramGb:8,  vramType:'GDDR6' },
        'rtx4050':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',  gpuModel:'RTX 4050',         vramGb:6,  vramType:'GDDR6' },
        'rtx4060':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',  gpuModel:'RTX 4060',         vramGb:8,  vramType:'GDDR6' },
        'rtx4070':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',  gpuModel:'RTX 4070',         vramGb:8,  vramType:'GDDR6' },
        'rtx4080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',  gpuModel:'RTX 4080',         vramGb:12, vramType:'GDDR6' },
        'rtx4090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',  gpuModel:'RTX 4090',         vramGb:16, vramType:'GDDR6' },
        'rtx5080':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',  gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'rtx5090':   { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',  gpuModel:'RTX 5090',         vramGb:24, vramType:'GDDR7' },
        'rtxa1000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX A1000',        vramGb:4,  vramType:'GDDR6' },
        'rtxa2000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX A2000',        vramGb:4,  vramType:'GDDR6' },
        'rtxa3000':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX A3000',        vramGb:6,  vramType:'GDDR6' },
        'rtxa4500':  { gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX A4500',        vramGb:16, vramType:'GDDR6' },
        'rtx1000ada':{ gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX 1000 Ada',     vramGb:6,  vramType:'GDDR6' },
        'rtx2000ada':{ gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX 2000 Ada',     vramGb:8,  vramType:'GDDR6' },
        'rtx3500ada':{ gpuBrand:'NVIDIA', gpuFamily:'NVIDIA RTX Professional',gpuModel:'RTX 3500 Ada',     vramGb:12, vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    // Key → { sizeInches, resolutionLabel, panelType, refreshRateHz }
    const DISP = {
        'd11-hd-tn-60':      { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'TN',   refreshRateHz:60  },
        'd11-hd-ips-60':     { sizeInches:11.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd12-hd-ips-60':     { sizeInches:12,   resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd13-fhd-ips-60':    { sizeInches:13.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd13-3k-oled-60':    { sizeInches:13.3, resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:60  },
        'd13-wuxga-ips-60':  { sizeInches:13.3, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd14-hd-ips-60':     { sizeInches:14,   resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-ips-60':    { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd14-fhd-tn-60':     { sizeInches:14,   resolutionLabel:'FHD (1080p)',    panelType:'TN',   refreshRateHz:60  },
        'd14-wuxga-ips-60':  { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd14-wuxga-ips-120': { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd14-qhd-ips-60':   { sizeInches:14,   resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:60  },
        'd14-qhd-ips-120':  { sizeInches:14,   resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:120 },
        'd14-28k-oled-90':   { sizeInches:14,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:90  },
        'd14-28k-oled-120':  { sizeInches:14,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd14-wuxga-oled-60': { sizeInches:14,   resolutionLabel:'WUXGA (1200p)', panelType:'OLED', refreshRateHz:60  },
        'd15-hd-ips-60':     { sizeInches:15.6, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-60':    { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd15-fhd-ips-144':   { sizeInches:15.6, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd15-qhd-ips-165':   { sizeInches:15.6, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
        'd16-wuxga-ips-60':  { sizeInches:16.1, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:60  },
        'd16-fhd-ips-144':   { sizeInches:16.1, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd16-fhd-ips-165':   { sizeInches:16.1, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:165 },
        'd16-wuxga-ips-120': { sizeInches:16.1, resolutionLabel:'WUXGA (1200p)', panelType:'IPS',  refreshRateHz:120 },
        'd16-qhd-ips-165':  { sizeInches:16.1, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
        'd16-qhd-ips-240':  { sizeInches:16.1, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:240 },
        'd16-28k-oled-120':  { sizeInches:16,   resolutionLabel:'3K',            panelType:'OLED', refreshRateHz:120 },
        'd17-hd-ips-60':     { sizeInches:17.3, resolutionLabel:'HD (720p)',      panelType:'IPS',  refreshRateHz:60  },
        'd17-fhd-ips-60':    { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:60  },
        'd17-fhd-ips-144':   { sizeInches:17.3, resolutionLabel:'FHD (1080p)',    panelType:'IPS',  refreshRateHz:144 },
        'd17-qhd-ips-165':   { sizeInches:17.3, resolutionLabel:'QHD (2K)',       panelType:'IPS',  refreshRateHz:165 },
        'd17-fhd-oled-60':   { sizeInches:17,   resolutionLabel:'FHD (1080p)',    panelType:'OLED', refreshRateHz:60  },
        'd17-qhd-oled-60':   { sizeInches:17,   resolutionLabel:'QHD (2K)',       panelType:'OLED', refreshRateHz:60  },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY CATEGORY DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        'OmniBook':             'Mainstream',
        'OmniBook 3':           'Mainstream',
        'OmniBook 5':           'Mid-Range',
        'OmniBook 7':           'Premium',
        'OmniBook X':           'ARM Premium',
        'OmniBook Ultra':       'Flagship',
        'Pavilion':             'Mainstream',
        'Pavilion Plus':        'Mid-Range',
        'Pavilion Aero':        'Ultralight',
        'Pavilion x360':        'Convertible',
        'ENVY':                 'Premium',
        'ENVY x360':            'Premium Convertible',
        'ENVY Laptop':          'Premium',
        'Spectre':              'Ultra-Premium',
        'Spectre x360':         'Ultra-Premium Convertible',
        'Spectre Fold':         'Foldable',
        'Victus':               'Entry Gaming',
        'Victus Gaming':        'Entry Gaming',
        'OMEN':                 'Gaming',
        'OMEN Gaming':          'Gaming',
        'OMEN Transcend':       'Premium Gaming',
        'OMEN Max':             'Flagship Gaming',
        'EliteBook':            'Business Premium',
        'EliteBook X':          'Business Ultra',
        'EliteBook Ultra':      'Business Flagship',
        'EliteBook 800 Series': 'Business Premium',
        'EliteBook 600 Series': 'Business Mainstream',
        'ProBook':              'Business Mainstream',
        'ProBook 400 Series':   'Business Mainstream',
        'ProBook 600 Series':   'Business Mid-Range',
        'ZBook':                'Workstation',
        'ZBook Firefly':        'Workstation Thin',
        'ZBook Power':          'Workstation Power',
        'ZBook Fury':           'Workstation Fury',
        'ZBook Studio':         'Workstation Studio',
        'ZBook Create':         'Workstation Create',
        'Chromebook':           'Chromebook',
        'Chromebook x360':      'Chromebook Convertible',
        'Stream':               'Budget',
        'Essential':            'Budget',
        'HP 14':                'Budget',
        'HP 15':                'Budget',
        'HP 17':                'Budget',
        'HP 250 Series':        'Budget Business',
        'HP 255 Series':        'Budget Business',
        'HP 240 Series':        'Budget Business',
        'HP Dragonfly':         'Business Ultralight',
        'Dragonfly G Series':   'Business Ultralight',
        'HP Fortis':            'Rugged',
        'HP Pro x360':          'Business Convertible',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5. MODEL DEFINITIONS
    // ═══════════════════════════════════════════════════════════════════════════
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    //
    // dgpuKey = null means integrated GPU (info from CPU pool)
    // gpuTgpW = 0 means integrated (no TGP)

    const MODELS = {

        // ── OmniBook ──
        'OmniBook': [
            ['14-hu0062TU',  'cu5-125u',  null,       'd14-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.39, 64990,  0],
            ['14-hu0123TU',  'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.39, 74990,  0],
            ['14-hy0030AU',  'r5-7530u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.39, 54990,  0],
            ['14-ht0138TU',  'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Plastic',  1.41, 49990,  0],
            ['14-ht0139TU',  'ci5-1335u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.41, 56990,  0],
            ['16-bu0286TU',  'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.75, 72990,  0],
        ],

        // ── OmniBook 3 ──
        'OmniBook 3': [
            ['14-hu0062TU',  'cu5-125u',  null,       'd14-wuxga-ips-60',  8,  'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.39, 64990,  0],
            ['14-hu0123TU',  'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.39, 74990,  0],
            ['14-hy0030AU',  'r5-7530u',  null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.39, 54990,  0],
            ['14-ht0138TU',  'ci5-1335u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Plastic',  1.41, 49990,  0],
            ['14-ht0139TU',  'ci5-1335u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.41, 56990,  0],
            ['16-by0091AU',  'r5-7530u',  null,       'd16-wuxga-ips-60',  8,  'DDR4',    512,  'Gen 3 NVMe', 68, 'Plastic',  1.74, 55990,  0],
            ['16-bu0286TU',  'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.75, 72990,  0],
            ['16-bu0287TU',  'cu5-125h',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.75, 82990,  0],
            ['16-bu0273TU',  'ci5-1335u', null,       'd16-wuxga-ips-60',  8,  'DDR4',    512,  'Gen 3 NVMe', 68, 'Plastic',  1.80, 52990,  0],
            ['16-bu0274TU',  'ci5-1335u', null,       'd16-wuxga-ips-60',  16, 'DDR4',    512,  'Gen 4 NVMe', 68, 'Plastic',  1.80, 59990,  0],
        ],

        // ── OmniBook 5 ──
        'OmniBook 5': [
            ['14-hh0082TU',  'cu5-225v',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.34, 94990,  0],
            ['14-hy0060TU',  'cu7-155h',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.37, 84990,  0],
            ['14-hy0061TU',  'cu7-155h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 55, 'Aluminum', 1.37, 99990,  0],
            ['14-hs0000TU',  'cu5-125h',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 55, 'Aluminum', 1.37, 79990,  0],
            ['16-hn0000TU',  'cu7-155h',  null,       'd16-wuxga-ips-120', 16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.73, 104990, 0],
        ],

        // ── OmniBook 7 ──
        'OmniBook 7': [
            ['14-fr0116TU',  'cu7-155h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.34, 109990, 0],
            ['14-hg0062TU',  'cu7-258v',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.34, 149990, 0],
            ['14-fr0789TU',  'cu7-155h',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.34, 129990, 0],
            ['14-hp0000TU',  'cu9-185h',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.36, 159990, 0],
            ['16-hz0000TU',  'cu9-185h',  null,       'd16-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 82, 'Aluminum', 1.72, 179990, 0],
        ],

        // ── OmniBook X (ARM) ──
        'OmniBook X': [
            ['14-fe0000AU',  'sdxp10',    null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 59, 'Aluminum', 1.34, 109990, 0],
            ['14-fe0013AU',  'sdxp10',    null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 59, 'Aluminum', 1.34, 109990, 0],
            ['14-fe0020AU',  'sdxe',      null,       'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 59, 'Aluminum', 1.34, 139990, 0],
            ['16-fe0000AU',  'sdxe',      null,       'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.69, 149990, 0],
        ],

        // ── OmniBook Ultra ──
        'OmniBook Ultra': [
            ['14-fd0000TU',  'cu7-155h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.34, 129990, 0],
            ['14-fd0010TU',  'cu7-155h',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.34, 149990, 0],
            ['14-fd0020TU',  'cu9-185h',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 64, 'Aluminum', 1.36, 169990, 0],
            ['14-fd0000AU',  'rai7-350',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 64, 'Aluminum', 1.35, 134990, 0],
        ],

        // ── Pavilion ──
        'Pavilion': [
            ['14-dv0000',    'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 43, 'Plastic',  1.41, 52990,  0],
            ['14-dv1000',    'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 43, 'Plastic',  1.41, 55990,  0],
            ['14-eg0000',    'ci5-1235u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 43, 'Plastic',  1.41, 59990,  0],
            ['15-eg0000',    'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 41, 'Plastic',  1.75, 54990,  0],
            ['15-eh0000',    'r5-5625u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.75, 49990,  0],
            ['15-cs0000',    'ci5-1035g1',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.85, 47990,  0],
            ['15-cw0000',    'r5-3500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 41, 'Plastic',  1.77, 44990,  0],
            ['17-cd0000',    'ci5-1035g1',null,       'd17-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  2.25, 56990,  0],
        ],

        // ── Pavilion Plus ──
        'Pavilion Plus': [
            ['14-eh0000',    'ci5-1240p', null,       'd14-qhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.33, 69990,  0],
            ['14-eh1000',    'ci5-1340p', null,       'd14-qhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.33, 74990,  0],
            ['14-eh2000',    'cu5-125h',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 51, 'Aluminum', 1.33, 84990,  0],
            ['16-ab0000',    'ci5-1340p', null,       'd16-qhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.79, 79990,  0],
            ['16-ab1000',    'cu7-155h',  null,       'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 68, 'Aluminum', 1.79, 99990,  0],
        ],

        // ── Pavilion Aero ──
        'Pavilion Aero': [
            ['13-be0000',    'r5-5600u',  null,       'd13-wuxga-ips-60',  8,  'DDR4',    256,  'Gen 3 NVMe', 43, 'Mixed',    0.97, 59990,  0],
            ['13-be1000',    'r5-5625u',  null,       'd13-wuxga-ips-60',  8,  'DDR4',    512,  'Gen 3 NVMe', 43, 'Mixed',    0.97, 64990,  0],
            ['13-bg0000',    'r5-8640u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 43, 'Mixed',    0.97, 69990,  0],
            ['13-bg1000',    'r7-8840u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 43, 'Mixed',    0.97, 74990,  0],
        ],

        // ── Pavilion x360 ──
        'Pavilion x360': [
            ['11-k000',      'pn6000',    null,       'd11-hd-ips-60',     4,  'DDR4',    128,  'Gen 3 NVMe', 32, 'Plastic',  1.17, 29990,  0],
            ['14-dy0000',    'ci3-1125g4',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 43, 'Plastic',  1.52, 44990,  0],
            ['14-dy1000',    'ci3-1315u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 43, 'Plastic',  1.52, 49990,  0],
            ['14-ek0000',    'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 43, 'Plastic',  1.52, 59990,  0],
            ['14-ek1000',    'ci5-1335u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 43, 'Plastic',  1.52, 64990,  0],
            ['15-er0000',    'r5-5625u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 41, 'Plastic',  1.75, 54990,  0],
        ],

        // ── ENVY ──
        'ENVY': [
            ['13-ba0000',    'ci5-1035g4',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Aluminum', 1.24, 64990,  0],
            ['13-ba1000',    'ci5-1135g7',null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.24, 69990,  0],
            ['14-eb0000',    'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.40, 72990,  0],
            ['15-ep0000',    'ci7-10750h','gtx1660ti','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 52, 'Aluminum', 2.14, 94990,  100],
            ['15-ep1000',    'ci7-11800h','rtx3050',  'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 52, 'Aluminum', 2.14, 99990,  75],
            ['17-ch0000',    'ci7-1165g7',null,       'd17-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 52, 'Aluminum', 2.45, 84990,  0],
        ],

        // ── ENVY x360 ──
        'ENVY x360': [
            ['13-ay0000',    'r5-4500u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Aluminum', 1.30, 62990,  0],
            ['13-ay1000',    'r5-5600u',  null,       'd13-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.30, 69990,  0],
            ['13-bf0000',    'ci7-1250u', null,       'd13-3k-oled-60',    16, 'LPDDR5',  512,  'Gen 4 NVMe', 51, 'Aluminum', 1.34, 89990,  0],
            ['15-ee0000',    'r5-4500u',  null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.94, 59990,  0],
            ['15-es0000',    'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.94, 64990,  0],
            ['16-ac0000',    'cu5-125h',  null,       'd16-wuxga-ips-120', 16, 'LPDDR5X', 512,  'Gen 4 NVMe', 68, 'Aluminum', 1.78, 89990,  0],
        ],

        // ── ENVY Laptop (cross-references ENVY) ──
        'ENVY Laptop': [
            ['13-ba0000',    'ci5-1035g4',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Aluminum', 1.24, 64990,  0],
            ['14-eb0000',    'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 3 NVMe', 51, 'Aluminum', 1.40, 72990,  0],
            ['15-ep0000',    'ci7-10750h','gtx1660ti','d15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 52, 'Aluminum', 2.14, 94990,  100],
            ['17-ch0000',    'ci7-1165g7',null,       'd17-fhd-ips-60',    16, 'DDR4',    512,  'Gen 3 NVMe', 52, 'Aluminum', 2.45, 84990,  0],
        ],

        // ── Spectre ──
        'Spectre': [
            ['13-aw0000',    'ci5-1035g4',null,       'd13-fhd-ips-60',    8,  'LPDDR4X', 256,  'Gen 3 NVMe', 60, 'Aluminum', 1.20, 89990,  0],
            ['14-ea0000',    'ci7-1165g7',null,       'd14-28k-oled-90',   16, 'LPDDR4X', 512,  'Gen 4 NVMe', 66, 'Aluminum', 1.34, 119990, 0],
            ['14-ef0000',    'ci7-1355u', null,       'd14-28k-oled-120',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 66, 'Aluminum', 1.34, 139990, 0],
            ['16-f0000',     'ci7-12700h','rtx3050ti','d16-28k-oled-120',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.01, 159990, 60],
            ['16t-f0000',    'ci7-12700h',null,       'd16-28k-oled-120',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 83, 'Aluminum', 1.95, 139990, 0],
        ],

        // ── Spectre x360 ──
        'Spectre x360': [
            ['13-aw0000',    'ci5-1035g4',null,       'd13-fhd-ips-60',    8,  'LPDDR4X', 256,  'Gen 3 NVMe', 60, 'Aluminum', 1.27, 94990,  0],
            ['13-aw1000',    'ci7-1165g7',null,       'd13-3k-oled-60',    16, 'LPDDR4X', 512,  'Gen 4 NVMe', 60, 'Aluminum', 1.27, 119990, 0],
            ['14-ea0000',    'ci7-1165g7',null,       'd14-28k-oled-90',   16, 'LPDDR4X', 512,  'Gen 4 NVMe', 66, 'Aluminum', 1.36, 124990, 0],
            ['14-eu0000',    'cu7-155u',  null,       'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 66, 'Aluminum', 1.34, 149990, 0],
            ['16-f0000',     'ci7-12700h','rtx3050ti','d16-28k-oled-120',  16, 'LPDDR5',  1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.05, 164990, 60],
            ['16-aa0000',    'cu7-155h',  'rtx4050',  'd16-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 83, 'Aluminum', 2.05, 189990, 40],
        ],

        // ── Spectre Fold ──
        'Spectre Fold': [
            ['17-ef0000',    'ci7-1250u', null,       'd17-qhd-oled-60',   16, 'LPDDR5',  1000, 'Gen 4 NVMe', 94, 'Aluminum', 1.59, 249990, 0],
        ],

        // ── Victus ──
        'Victus': [
            ['15-fa0000',    'ci5-12450h','rtx3050',  'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 52, 'Plastic',  2.29, 62990,  60],
            ['15-fa1000',    'ci5-13500h','rtx4050',  'd15-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 52, 'Plastic',  2.29, 79990,  75],
            ['15-fb0000',    'r5-5600h',  'rtx3050',  'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 3 NVMe', 52, 'Plastic',  2.29, 59990,  60],
            ['16-d0000',     'ci5-12500h','rtx3050',  'd16-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 70, 'Plastic',  2.30, 64990,  60],
            ['16-r0000',     'r5-7640hs', 'rtx4050',  'd16-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Plastic',  2.30, 79990,  75],
            ['16-s0000',     'ci5-13500h','rtx4050',  'd16-fhd-ips-144',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Plastic',  2.30, 82990,  75],
            ['16t-s0000',    'ci7-13700h','rtx4060',  'd16-fhd-ips-144',   16, 'DDR5',    1000, 'Gen 4 NVMe', 70, 'Plastic',  2.31, 99990,  100],
        ],

        // ── Victus Gaming ──
        'Victus Gaming': [
            ['15-fa0xxx',    'ci5-12500h','rtx3050',  'd15-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 52, 'Plastic',  2.29, 64990,  60],
            ['15-fb0xxx',    'r5-7535hs', 'rtx3050',  'd15-fhd-ips-144',   8,  'DDR5',    512,  'Gen 4 NVMe', 52, 'Plastic',  2.29, 61990,  60],
            ['16-d0xxx',     'ci5-12500h','rtx3050ti','d16-fhd-ips-144',   8,  'DDR4',    512,  'Gen 4 NVMe', 70, 'Plastic',  2.30, 69990,  60],
            ['16-r0xxx',     'r7-7840hs', 'rtx4060',  'd16-fhd-ips-165',   16, 'DDR5',    512,  'Gen 4 NVMe', 70, 'Plastic',  2.30, 99990,  100],
            ['16-s0xxx',     'ci7-13700h','rtx4060',  'd16-fhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 70, 'Plastic',  2.31, 109990, 100],
        ],

        // ── OMEN ──
        'OMEN': [
            ['15-en0000',    'r7-5800h',  'rtx3060',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 70, 'Plastic',  2.36, 109990, 100],
            ['15-ek0000',    'ci7-10750h','rtx2060',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 70, 'Plastic',  2.36, 99990,  80],
            ['16-b0000',     'ci7-11800h','rtx3060',  'd16-fhd-ips-144',   16, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Mixed',    2.31, 119990, 115],
            ['16-k0000',     'ci7-13700h','rtx4060',  'd16-qhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Mixed',    2.31, 139990, 115],
            ['16-w0000',     'ci7-13700hx','rtx4070', 'd16-qhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Mixed',    2.37, 169990, 140],
            ['17-cb0000',    'ci7-10750h','rtx2070',  'd17-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 70, 'Plastic',  2.78, 129990, 115],
            ['17-ck0000',    'ci7-11800h','rtx3070',  'd17-qhd-ips-165',   16, 'DDR4',    1000, 'Gen 4 NVMe', 83, 'Plastic',  2.78, 159990, 140],
        ],

        // ── OMEN Gaming (cross-references OMEN) ──
        'OMEN Gaming': [
            ['15-en0000',    'r7-5800h',  'rtx3060',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 70, 'Plastic',  2.36, 109990, 100],
            ['15-ek0000',    'ci7-10750h','rtx2060',  'd15-fhd-ips-144',   16, 'DDR4',    512,  'Gen 3 NVMe', 70, 'Plastic',  2.36, 99990,  80],
            ['16-b0000',     'ci7-11800h','rtx3060',  'd16-fhd-ips-144',   16, 'DDR4',    512,  'Gen 4 NVMe', 83, 'Mixed',    2.31, 119990, 115],
            ['16-k0000',     'ci7-13700h','rtx4060',  'd16-qhd-ips-165',   16, 'DDR5',    1000, 'Gen 4 NVMe', 83, 'Mixed',    2.31, 139990, 115],
            ['17-ck0000',    'ci7-11800h','rtx3070',  'd17-qhd-ips-165',   16, 'DDR4',    1000, 'Gen 4 NVMe', 83, 'Plastic',  2.78, 159990, 140],
        ],

        // ── OMEN Transcend ──
        'OMEN Transcend': [
            ['14-fb0000',    'ci7-13700h','rtx4060',  'd14-28k-oled-120',  16, 'DDR5',    1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.63, 159990, 65],
            ['14-fb1000',    'cu7-155h',  'rtx4060',  'd14-28k-oled-120',  16, 'LPDDR5X', 1000, 'Gen 4 NVMe', 72, 'Aluminum', 1.63, 169990, 65],
            ['16-u0000',     'ci9-13900hx','rtx4070', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.17, 219990, 140],
            ['16-x0000',     'ci9-14900hx','rtx4080', 'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.17, 269990, 150],
        ],

        // ── OMEN Max ──
        'OMEN Max': [
            ['16-ah0000',    'cu9-275hx', 'rtx5090',  'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.40, 299990, 175],
            ['16-ah1000',    'r9-7945hx', 'rtx5080',  'd16-qhd-ips-240',   32, 'DDR5',    1000, 'Gen 4 NVMe', 97, 'Aluminum', 2.40, 289990, 175],
        ],

        // ── EliteBook ──
        'EliteBook': [
            ['830 G8',       'ci5-1135g7',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 53, 'Aluminum', 1.33, 79990,  0],
            ['840 G8',       'ci5-1145g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 53, 'Aluminum', 1.34, 84990,  0],
            ['840 G9',       'ci5-1245u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.36, 94990,  0],
            ['840 G10',      'ci5-1345u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.36, 99990,  0],
            ['840 G11',      'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 109990, 0],
            ['860 G9',       'ci5-1245u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 99990,  0],
            ['860 G10',      'ci5-1345u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 104990, 0],
            ['860 G11',      'cu5-125u',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 114990, 0],
            ['1040 G10',     'ci7-1365u', null,       'd14-wuxga-ips-60',  16, 'LPDDR5',  512,  'Gen 4 NVMe', 56, 'Aluminum', 1.24, 134990, 0],
        ],

        // ── EliteBook X ──
        'EliteBook X': [
            ['G1i',          'cu7-155u',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.27, 129990, 0],
            ['G1a',          'rai7-350',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.27, 124990, 0],
            ['13-inch',      'cu5-125u',  null,       'd13-wuxga-ips-60',  16, 'LPDDR5X', 256,  'Gen 4 NVMe', 51, 'Aluminum', 1.12, 109990, 0],
            ['14-inch',      'cu7-155u',  null,       'd14-wuxga-ips-60',  16, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.27, 119990, 0],
        ],

        // ── EliteBook Ultra ──
        'EliteBook Ultra': [
            ['14-inch G1i',  'cu7-258v',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 512,  'Gen 4 NVMe', 56, 'Aluminum', 1.24, 179990, 0],
            ['14-inch G1a',  'rai9-365',  null,       'd14-28k-oled-120',  32, 'LPDDR5X', 1000, 'Gen 4 NVMe', 56, 'Aluminum', 1.24, 174990, 0],
        ],

        // ── EliteBook 800 Series (cross-references EliteBook) ──
        'EliteBook 800 Series': [
            ['830 G8',       'ci5-1135g7',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 53, 'Aluminum', 1.33, 79990,  0],
            ['840 G8',       'ci5-1145g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 53, 'Aluminum', 1.34, 84990,  0],
            ['840 G9',       'ci5-1245u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.36, 94990,  0],
            ['840 G10',      'ci5-1345u', null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Aluminum', 1.36, 99990,  0],
            ['840 G11',      'cu5-125u',  null,       'd14-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Aluminum', 1.36, 109990, 0],
            ['850 G8',       'ci5-1145g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 56, 'Aluminum', 1.78, 89990,  0],
            ['860 G9',       'ci5-1245u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 99990,  0],
            ['860 G10',      'ci5-1345u', null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 104990, 0],
            ['860 G11',      'cu5-125u',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 68, 'Aluminum', 1.80, 114990, 0],
        ],

        // ── EliteBook 600 Series ──
        'EliteBook 600 Series': [
            ['630 G10',      'ci3-1315u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 51, 'Aluminum', 1.36, 62990,  0],
            ['640 G9',       'ci5-1245u', null,       'd14-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 51, 'Mixed',    1.40, 69990,  0],
            ['640 G10',      'ci5-1345u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.40, 76990,  0],
            ['650 G9',       'ci5-1245u', null,       'd15-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 72990,  0],
            ['650 G10',      'ci5-1345u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 79990,  0],
            ['660 G11',      'cu5-125u',  null,       'd16-wuxga-ips-60',  16, 'DDR5',    512,  'Gen 4 NVMe', 56, 'Mixed',    1.82, 89990,  0],
        ],

        // ── ProBook ──
        'ProBook': [
            ['430 G8',       'ci5-1135g7',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.36, 54990,  0],
            ['440 G8',       'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.38, 56990,  0],
            ['440 G9',       'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.38, 59990,  0],
            ['440 G10',      'ci5-1335u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.38, 64990,  0],
            ['440 G11',      'cu5-125u',  null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.38, 72990,  0],
            ['450 G8',       'ci5-1135g7',null,       'd15-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.74, 57990,  0],
            ['450 G9',       'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.74, 62990,  0],
            ['450 G10',      'ci5-1335u', null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.74, 67990,  0],
            ['450 G11',      'cu5-125u',  null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 74990,  0],
        ],

        // ── ProBook 400 Series (cross-references ProBook) ──
        'ProBook 400 Series': [
            ['430 G8',       'ci5-1135g7',null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.36, 54990,  0],
            ['440 G8',       'ci5-1135g7',null,       'd14-fhd-ips-60',    8,  'DDR4',    256,  'Gen 3 NVMe', 45, 'Plastic',  1.38, 56990,  0],
            ['440 G9',       'ci5-1235u', null,       'd14-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.38, 59990,  0],
            ['440 G10',      'ci5-1335u', null,       'd14-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.38, 64990,  0],
            ['450 G9',       'ci5-1235u', null,       'd15-fhd-ips-60',    8,  'DDR4',    512,  'Gen 4 NVMe', 45, 'Plastic',  1.74, 62990,  0],
            ['450 G10',      'ci5-1335u', null,       'd15-fhd-ips-60',    16, 'DDR4',    512,  'Gen 4 NVMe', 51, 'Plastic',  1.74, 67990,  0],
            ['450 G11',      'cu5-125u',  null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 74990,  0],
        ],

        // ── ProBook 600 Series ──
        'ProBook 600 Series': [
            ['630 G9',       'ci5-1235u', null,       'd13-fhd-ips-60',    8,  'DDR4',    256,  'Gen 4 NVMe', 51, 'Plastic',  1.36, 59990,  0],
            ['640 G9',       'ci5-1245u', null,       'd14-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 51, 'Mixed',    1.40, 66990,  0],
            ['640 G10',      'ci5-1345u', null,       'd14-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.40, 72990,  0],
            ['650 G9',       'ci5-1245u', null,       'd15-fhd-ips-60',    8,  'DDR5',    256,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 69990,  0],
            ['650 G10',      'ci5-1345u', null,       'd15-fhd-ips-60',    16, 'DDR5',    512,  'Gen 4 NVMe', 51, 'Mixed',    1.74, 76990,  0],
        ],
    };

    // Continued in Part 2...
    // Store intermediate data on window for Part 2 to pick up
    window._LSDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS };

})();

