/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MSI Laptop Database — Part 1
 * Complete Specifications · CPU / GPU / Display Pools · Modern / Prestige /
 * Summit / Creator / CreatorPro Families
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // 1. CPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const CPU = {
        // ── Intel Core i3 ──
        'ci3-1215u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i3',      cpuGeneration:'12th Gen',  cpuSuffix:'U',   totalCores:6,  totalThreads:8,   tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci3-1315u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i3',      cpuGeneration:'13th Gen',  cpuSuffix:'U',   totalCores:6,  totalThreads:8,   tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },

        // ── Intel Core i5 (U / P / H) ──
        'ci5-1135g7': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'11th Gen',  cpuSuffix:'G7',  totalCores:4,  totalThreads:8,   tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-1235u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'12th Gen',  cpuSuffix:'U',   totalCores:10, totalThreads:12,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-1240p':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'12th Gen',  cpuSuffix:'P',   totalCores:12, totalThreads:16,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-1335u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'13th Gen',  cpuSuffix:'U',   totalCores:10, totalThreads:12,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-1340p':  { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'13th Gen',  cpuSuffix:'P',   totalCores:12, totalThreads:16,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-12450h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:8,  totalThreads:12,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci5-12500h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:12, totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-13420h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'13th Gen',  cpuSuffix:'H',   totalCores:8,  totalThreads:12,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci5-13500h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'13th Gen',  cpuSuffix:'H',   totalCores:12, totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-11300h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'11th Gen',  cpuSuffix:'H',   totalCores:4,  totalThreads:8,   tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci5-11400h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'11th Gen',  cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci5-10300h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'10th Gen',  cpuSuffix:'H',   totalCores:4,  totalThreads:8,   tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci5-10500h': { cpuBrand:'Intel', cpuFamily:'Intel Core i5',      cpuGeneration:'10th Gen',  cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },

        // ── Intel Core i7 (U / P / H / HX / HK) ──
        'ci7-1165g7': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'11th Gen',  cpuSuffix:'G7',  totalCores:4,  totalThreads:8,   tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1195g7': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'11th Gen',  cpuSuffix:'G7',  totalCores:4,  totalThreads:8,   tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1255u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'U',   totalCores:10, totalThreads:12,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1260p':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'P',   totalCores:12, totalThreads:16,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1280p':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'P',   totalCores:14, totalThreads:20,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1355u':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'13th Gen',  cpuSuffix:'U',   totalCores:10, totalThreads:12,  tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-1360p':  { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'13th Gen',  cpuSuffix:'P',   totalCores:12, totalThreads:16,  tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-12650h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:10, totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-12700h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-13620h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'13th Gen',  cpuSuffix:'H',   totalCores:10, totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-13700h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'13th Gen',  cpuSuffix:'H',   totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-13700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'13th Gen',  cpuSuffix:'HX',  totalCores:16, totalThreads:24,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-12700hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'HX',  totalCores:16, totalThreads:24,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-12800hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'HX',  totalCores:16, totalThreads:24,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-12800h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-11375h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'11th Gen',  cpuSuffix:'H',   totalCores:4,  totalThreads:8,   tdpWatts:35, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci7-11800h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'11th Gen',  cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci7-10750h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'10th Gen',  cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci7-10870h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'10th Gen',  cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },
        'ci7-10875h': { cpuBrand:'Intel', cpuFamily:'Intel Core i7',      cpuGeneration:'10th Gen',  cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics 630' },

        // ── Intel Core i9 (H / HX / HK) ──
        'ci9-12900h': { cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'12th Gen',  cpuSuffix:'H',   totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci9-12900hk':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'12th Gen',  cpuSuffix:'HK',  totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci9-12900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'12th Gen',  cpuSuffix:'HX',  totalCores:16, totalThreads:24,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci9-13900h': { cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'13th Gen',  cpuSuffix:'H',   totalCores:14, totalThreads:20,  tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Iris Xe',  intGpuModel:'Iris Xe Graphics' },
        'ci9-13900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'13th Gen',  cpuSuffix:'HX',  totalCores:24, totalThreads:32,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci9-13980hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'13th Gen',  cpuSuffix:'HX',  totalCores:24, totalThreads:32,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },
        'ci9-14900hx':{ cpuBrand:'Intel', cpuFamily:'Intel Core i9',      cpuGeneration:'14th Gen',  cpuSuffix:'HX',  totalCores:24, totalThreads:32,  tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD',      intGpuModel:'UHD Graphics' },

        // ── Intel Core Ultra ──
        'cu5-125h':   { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 5', cpuGeneration:'Intel Core Ultra (Series 1)', cpuSuffix:'H', totalCores:14, totalThreads:18, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc',    intGpuModel:'Arc Graphics' },
        'cu7-155h':   { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Intel Core Ultra (Series 1)', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc',    intGpuModel:'Arc Graphics' },
        'cu9-185h':   { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 9', cpuGeneration:'Intel Core Ultra (Series 1)', cpuSuffix:'H', totalCores:16, totalThreads:22, tdpWatts:45, intGpuBrand:'Intel', intGpuFamily:'Intel Arc',    intGpuModel:'Arc Graphics' },
        'cu7-255h':   { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Intel Core Ultra (Series 2)', cpuSuffix:'H', totalCores:16, totalThreads:16, tdpWatts:28, intGpuBrand:'Intel', intGpuFamily:'Intel Arc',    intGpuModel:'Arc 140T' },
        'cu7-258v':   { cpuBrand:'Intel', cpuFamily:'Intel Core Ultra 7', cpuGeneration:'Intel Core Ultra (Series 2)', cpuSuffix:'V', totalCores:8,  totalThreads:8,  tdpWatts:17, intGpuBrand:'Intel', intGpuFamily:'Intel Arc',    intGpuModel:'Arc 140V' },

        // ── AMD Ryzen 5 ──
        'r5-4500u':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 5',         cpuGeneration:'Zen 2',     cpuSuffix:'U',   totalCores:6,  totalThreads:6,   tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r5-4600h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 5',         cpuGeneration:'Zen 2',     cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r5-5500u':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 5',         cpuGeneration:'Zen 3',     cpuSuffix:'U',   totalCores:6,  totalThreads:12,  tdpWatts:15, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r5-5600h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 5',         cpuGeneration:'Zen 3',     cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r5-6600h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 5',         cpuGeneration:'Zen 3+',    cpuSuffix:'H',   totalCores:6,  totalThreads:12,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 660M',     intGpuModel:'Radeon 660M' },

        // ── AMD Ryzen 7 ──
        'r7-4800h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 2',     cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r7-5800h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 3',     cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon Graphics', intGpuModel:'Radeon Graphics' },
        'r7-6800h':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 3+',    cpuSuffix:'H',   totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 680M',     intGpuModel:'Radeon 680M' },
        'r7-7735hs':  { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 3+',    cpuSuffix:'HS',  totalCores:8,  totalThreads:16,  tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 680M',     intGpuModel:'Radeon 680M' },
        'r7-7840hs':  { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 4',     cpuSuffix:'HS',  totalCores:8,  totalThreads:16,  tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 780M',     intGpuModel:'Radeon 780M' },
        'r7-8845hs':  { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 7',         cpuGeneration:'Zen 4',     cpuSuffix:'HS',  totalCores:8,  totalThreads:16,  tdpWatts:35, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 780M',     intGpuModel:'Radeon 780M' },

        // ── AMD Ryzen 9 ──
        'r9-6900hx':  { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 9',         cpuGeneration:'Zen 3+',    cpuSuffix:'HX',  totalCores:8,  totalThreads:16,  tdpWatts:45, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 680M',     intGpuModel:'Radeon 680M' },
        'r9-7945hx':  { cpuBrand:'AMD', cpuFamily:'AMD Ryzen 9',         cpuGeneration:'Zen 4',     cpuSuffix:'HX',  totalCores:16, totalThreads:32,  tdpWatts:55, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 610M',     intGpuModel:'Radeon 610M' },

        // ── AMD Ryzen AI ──
        'rai9-365':   { cpuBrand:'AMD', cpuFamily:'AMD Ryzen AI 9',      cpuGeneration:'Zen 5',     cpuSuffix:'No Suffix', totalCores:10, totalThreads:20, tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 880M', intGpuModel:'Radeon 880M' },
        'rai9-hx370': { cpuBrand:'AMD', cpuFamily:'AMD Ryzen AI 9',      cpuGeneration:'Zen 5',     cpuSuffix:'HX',  totalCores:12, totalThreads:24,  tdpWatts:28, intGpuBrand:'AMD', intGpuFamily:'AMD Radeon 890M',     intGpuModel:'Radeon 890M' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 2. DEDICATED GPU COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DGPU = {
        // ── NVIDIA GeForce GTX ──
        'gtx1650':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650',         vramGb:4,  vramType:'GDDR6' },
        'gtx1650ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1650 Ti',      vramGb:4,  vramType:'GDDR6' },
        'gtx1660ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce GTX',             gpuModel:'GTX 1660 Ti',      vramGb:6,  vramType:'GDDR6' },
        // ── NVIDIA GeForce RTX 20 ──
        'rtx2060':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2060',         vramGb:6,  vramType:'GDDR6' },
        'rtx2070':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070',         vramGb:8,  vramType:'GDDR6' },
        'rtx2070smq': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2070 Super MQ',vramGb:8,  vramType:'GDDR6' },
        'rtx2080smq': { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 20 Series',   gpuModel:'RTX 2080 Super MQ',vramGb:8,  vramType:'GDDR6' },
        // ── NVIDIA GeForce RTX 30 ──
        'rtx3050':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3050',         vramGb:4,  vramType:'GDDR6' },
        'rtx3050ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3050 Ti',      vramGb:4,  vramType:'GDDR6' },
        'rtx3060':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3060',         vramGb:6,  vramType:'GDDR6' },
        'rtx3070':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3070',         vramGb:8,  vramType:'GDDR6' },
        'rtx3070ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3070 Ti',      vramGb:8,  vramType:'GDDR6' },
        'rtx3080':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3080',         vramGb:8,  vramType:'GDDR6' },
        'rtx3080ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 30 Series',   gpuModel:'RTX 3080 Ti',      vramGb:16, vramType:'GDDR6' },
        // ── NVIDIA GeForce RTX 40 ──
        'rtx4050':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4050',         vramGb:6,  vramType:'GDDR6' },
        'rtx4060':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4060',         vramGb:8,  vramType:'GDDR6' },
        'rtx4070':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4070',         vramGb:8,  vramType:'GDDR6' },
        'rtx4080':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4080',         vramGb:12, vramType:'GDDR6' },
        'rtx4090':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 40 Series',   gpuModel:'RTX 4090',         vramGb:16, vramType:'GDDR6' },
        // ── NVIDIA GeForce RTX 50 ──
        'rtx5070ti':  { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5070 Ti',      vramGb:12, vramType:'GDDR7' },
        'rtx5080':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5080',         vramGb:16, vramType:'GDDR7' },
        'rtx5090':    { gpuBrand:'NVIDIA', gpuFamily:'GeForce RTX 50 Series',   gpuModel:'RTX 5090',         vramGb:24, vramType:'GDDR7' },
        // ── NVIDIA Quadro / RTX Pro ──
        'rtxa2000':   { gpuBrand:'NVIDIA', gpuFamily:'RTX PRO',                 gpuModel:'RTX A2000',        vramGb:4,  vramType:'GDDR6' },
        'rtxa3000':   { gpuBrand:'NVIDIA', gpuFamily:'RTX PRO',                 gpuModel:'RTX A3000',        vramGb:6,  vramType:'GDDR6' },
        'rtxa5000':   { gpuBrand:'NVIDIA', gpuFamily:'RTX PRO',                 gpuModel:'RTX A5000',        vramGb:16, vramType:'GDDR6' },
        'rtxa5500':   { gpuBrand:'NVIDIA', gpuFamily:'RTX PRO',                 gpuModel:'RTX A5500',        vramGb:16, vramType:'GDDR6' },
        // ── AMD Radeon RX ──
        'rx5500m':    { gpuBrand:'AMD', gpuFamily:'AMD Radeon RX',              gpuModel:'RX 5500M',         vramGb:4,  vramType:'GDDR6' },
        'rx6600m':    { gpuBrand:'AMD', gpuFamily:'AMD Radeon RX',              gpuModel:'RX 6600M',         vramGb:8,  vramType:'GDDR6' },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 3. DISPLAY COMPONENT POOL
    // ═══════════════════════════════════════════════════════════════════════════
    const DISP = {
        'd14-fhd-ips-60':       { sizeInches:14.0, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:60  },
        'd14-fhd-ips-144':      { sizeInches:14.0, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:144 },
        'd14-wuxga-ips-60':     { sizeInches:14.0, resolutionLabel:'WUXGA (1920×1200)',     panelType:'IPS',      refreshRateHz:60  },
        'd14-wuxga-ips-120':    { sizeInches:14.0, resolutionLabel:'WUXGA (1920×1200)',     panelType:'IPS',      refreshRateHz:120 },
        'd14-qhd-ips-120':     { sizeInches:14.0, resolutionLabel:'QHD+ (2560×1600)',      panelType:'IPS',      refreshRateHz:120 },
        'd14-oled-2.8k-120':    { sizeInches:14.0, resolutionLabel:'2.8K OLED (2880×1800)', panelType:'OLED',     refreshRateHz:120 },
        'd14-miniled-2k-165':   { sizeInches:14.0, resolutionLabel:'2K (2560×1600)',        panelType:'Mini LED', refreshRateHz:165 },
        'd15-fhd-ips-60':       { sizeInches:15.6, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:60  },
        'd15-fhd-ips-120':      { sizeInches:15.6, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:120 },
        'd15-fhd-ips-144':      { sizeInches:15.6, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:144 },
        'd15-fhd-ips-240':      { sizeInches:15.6, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:240 },
        'd15-fhd-ips-360':      { sizeInches:15.6, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:360 },
        'd15-qhd-ips-165':      { sizeInches:15.6, resolutionLabel:'QHD (2560×1440)',       panelType:'IPS',      refreshRateHz:165 },
        'd15-wqxga-ips-120':    { sizeInches:15.6, resolutionLabel:'WQXGA (2560×1600)',     panelType:'IPS',      refreshRateHz:120 },
        'd13-fhd-ips-60':       { sizeInches:13.3, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:60  },
        'd13-wuxga-ips-60':     { sizeInches:13.4, resolutionLabel:'WUXGA (1920×1200)',     panelType:'IPS',      refreshRateHz:60  },
        'd16-wuxga-ips-60':     { sizeInches:16.0, resolutionLabel:'WUXGA (1920×1200)',     panelType:'IPS',      refreshRateHz:60  },
        'd16-wuxga-ips-165':    { sizeInches:16.0, resolutionLabel:'WUXGA (1920×1200)',     panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-120':    { sizeInches:16.0, resolutionLabel:'WQXGA (2560×1600)',     panelType:'IPS',      refreshRateHz:120 },
        'd16-wqxga-ips-165':    { sizeInches:16.0, resolutionLabel:'WQXGA (2560×1600)',     panelType:'IPS',      refreshRateHz:165 },
        'd16-wqxga-ips-240':    { sizeInches:16.0, resolutionLabel:'WQXGA (2560×1600)',     panelType:'IPS',      refreshRateHz:240 },
        'd16-qhd-ips-240':      { sizeInches:16.0, resolutionLabel:'QHD+ (2560×1600)',      panelType:'IPS',      refreshRateHz:240 },
        'd16-oled-2k-120':      { sizeInches:16.0, resolutionLabel:'2K OLED (2560×1600)',   panelType:'OLED',     refreshRateHz:120 },
        'd16-uhd-miniled-120':  { sizeInches:16.0, resolutionLabel:'UHD+ (3840×2400)',      panelType:'Mini LED', refreshRateHz:120 },
        'd17-fhd-ips-144':      { sizeInches:17.3, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:144 },
        'd17-fhd-ips-240':      { sizeInches:17.3, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:240 },
        'd17-fhd-ips-360':      { sizeInches:17.3, resolutionLabel:'FHD (1920×1080)',       panelType:'IPS',      refreshRateHz:360 },
        'd17-qhd-ips-165':      { sizeInches:17.3, resolutionLabel:'QHD (2560×1440)',       panelType:'IPS',      refreshRateHz:165 },
        'd17-qhd-ips-240':      { sizeInches:17.3, resolutionLabel:'QHD (2560×1440)',       panelType:'IPS',      refreshRateHz:240 },
        'd17-uhd-ips-120':      { sizeInches:17.3, resolutionLabel:'UHD (3840×2160)',       panelType:'IPS',      refreshRateHz:120 },
        'd18-uhd-miniled-120':  { sizeInches:18.0, resolutionLabel:'UHD+ (3840×2400)',      panelType:'Mini LED', refreshRateHz:120 },
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 4. FAMILY → CATEGORY MAP
    // ═══════════════════════════════════════════════════════════════════════════
    const FAMILY_CATEGORIES = {
        'Modern':               'Business',     'Modern 14':             'Business',     'Modern 15':             'Business',
        'Prestige':             'Premium',      'Prestige 13':           'Premium',      'Prestige 14':           'Premium',
        'Prestige 16':          'Premium',      'Prestige AI':           'Premium',
        'Summit':               'Business',     'Summit E13':            'Business',     'Summit E14':            'Business',
        'Summit E16':           'Business',     'Summit Flip':           'Business',
        'Creator':              'Creator',      'Creator M Series':      'Creator',      'Creator Z Series':      'Creator',
        'CreatorPro':           'Creator',      'CreatorPro M Series':   'Creator',      'CreatorPro Z Series':   'Creator',
        'CreatorPro X Series':  'Creator',
        'Stealth':              'Gaming',       'Stealth 14':            'Gaming',       'Stealth 15':            'Gaming',
        'Stealth 16':           'Gaming',       'Stealth 17':            'Gaming',       'Stealth Studio':        'Gaming',
        'Raider':               'Gaming',       'Raider GE Series':     'Gaming',       'Raider 16':             'Gaming',
        'Titan':                'Gaming',       'Titan GT Series':       'Gaming',       'Titan GT77':            'Gaming',
        'Titan GT83':           'Gaming',
        'Vector':               'Gaming',       'Vector GP Series':      'Gaming',       'Vector GF Series':      'Gaming',
        'Vector HX':            'Gaming',
        'Crosshair':            'Gaming',       'Crosshair 15':         'Gaming',       'Crosshair 16':          'Gaming',
        'Katana':               'Gaming',       'Katana 15':             'Gaming',       'Katana 17':             'Gaming',
        'Cyborg':               'Gaming',       'Cyborg 14':             'Gaming',       'Cyborg 15':             'Gaming',
        'Cyborg 16':            'Gaming',
        'Sword':                'Gaming',       'Sword 15':              'Gaming',       'Sword 16':              'Gaming',
        'Sword 17':             'Gaming',
        'Pulse':                'Gaming',       'Pulse 15':              'Gaming',       'Pulse 17':              'Gaming',
        'Thin':                 'Gaming',       'Thin GF Series':        'Gaming',       'Thin 15':               'Gaming',
        'Thin 16':              'Gaming',
        'Bravo':                'Gaming',       'Bravo 15':              'Gaming',       'Bravo 17':              'Gaming',
        'GF Series':            'Gaming',       'GL Series':             'Gaming',       'GP Series':             'Gaming',
        'GS Series':            'Gaming',       'GT Series':             'Gaming',       'GE Series':             'Gaming',
        'Workstation':          'Workstation',  'WS Series':             'Workstation',
        'Other':                'Other',        'Unknown / Not Sure':    'Other',
    };

    // ═══════════════════════════════════════════════════════════════════════════
    // 5A. MODEL DEFINITIONS — Modern / Prestige / Summit / Creator / CreatorPro
    // Format: [modelNum, cpuKey, dgpuKey|null, dispKey, ramGB, ramType, storageGB, storageType, batteryWh, material, weightKg, priceINR, gpuTgpW]
    // ═══════════════════════════════════════════════════════════════════════════
    const MODELS = {

        // ── Modern (umbrella) ──
        'Modern': [
            ['Modern 14 C12M',     'ci5-1235u',  null,       'd14-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Aluminum', 1.40, 54990, 0],
            ['Modern 14 H D12M',   'ci7-12700h', null,       'd14-fhd-ips-60',    16,  'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 1.40, 74990, 0],
            ['Modern 14 H D13MG',  'ci5-13500h', 'rtx3050',  'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 1.40, 84990, 35],
            ['Modern 15 B12M',     'ci5-1235u',  null,       'd15-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Plastic',  1.70, 49990, 0],
            ['Modern 15 B13M',     'ci5-1335u',  null,       'd15-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Plastic',  1.70, 52990, 0],
        ],

        // ── Modern 14 ──
        'Modern 14': [
            ['C11M',               'ci5-1135g7', null,       'd14-fhd-ips-60',     8,  'DDR4',    512, 'Gen 3 NVMe', 39.3, 'Aluminum', 1.30, 49990, 0],
            ['C12M',               'ci5-1235u',  null,       'd14-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Aluminum', 1.40, 54990, 0],
            ['H D12M',             'ci7-12700h', null,       'd14-fhd-ips-60',    16,  'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 1.40, 74990, 0],
            ['H D13MG',            'ci5-13500h', 'rtx3050',  'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 1.40, 84990, 35],
        ],

        // ── Modern 15 ──
        'Modern 15': [
            ['B11M',               'ci5-1135g7', null,       'd15-fhd-ips-60',     8,  'DDR4',    512, 'Gen 3 NVMe', 39.3, 'Plastic',  1.70, 44990, 0],
            ['B12M',               'ci5-1235u',  null,       'd15-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Plastic',  1.70, 49990, 0],
            ['B13M',               'ci5-1335u',  null,       'd15-fhd-ips-60',     8,  'DDR4',    512, 'Gen 4 NVMe', 39.3, 'Plastic',  1.70, 52990, 0],
            ['B13',                'ci5-1335u',  null,       'd15-fhd-ips-60',     8,  'DDR4',    256, 'Gen 4 NVMe', 39.3, 'Plastic',  1.70, 47990, 0],
        ],

        // ── Prestige (umbrella) ──
        'Prestige': [
            ['13Evo A12M',         'ci7-1260p',  null,       'd13-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 55.0, 'Aluminum', 0.99, 109990, 0],
            ['13Evo A13M',         'ci7-1360p',  null,       'd13-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 55.0, 'Aluminum', 0.99, 114990, 0],
            ['14Evo A12M',         'ci7-1260p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.29, 99990,  0],
            ['14Evo A13M',         'ci7-1360p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.29, 104990, 0],
            ['16Evo A12M',         'ci7-1280p',  null,       'd16-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 1.70, 119990, 0],
            ['16 Studio A13V',     'ci7-13700h', 'rtx4060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.10, 179990, 100],
        ],

        // ── Prestige 13 ──
        'Prestige 13': [
            ['A11M',               'ci7-1165g7', null,       'd13-fhd-ips-60',    16,  'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Aluminum', 0.99, 89990,  0],
            ['A12M',               'ci7-1260p',  null,       'd13-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 55.0, 'Aluminum', 0.99, 109990, 0],
            ['A13M',               'ci7-1360p',  null,       'd13-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 55.0, 'Aluminum', 0.99, 114990, 0],
            ['Evo',                'ci7-1360p',  null,       'd13-wuxga-ips-60',  16,  'DDR5',   1000, 'Gen 4 NVMe', 55.0, 'Aluminum', 0.99, 124990, 0],
        ],

        // ── Prestige 14 ──
        'Prestige 14': [
            ['A10SC',              'ci7-10710u', 'gtx1650',  'd14-fhd-ips-60',    16,  'DDR4',    512, 'Gen 3 NVMe', 52.0, 'Aluminum', 1.29, 109990, 40],
            ['A11SC',              'ci7-1195g7', 'gtx1650',  'd14-fhd-ips-60',    16,  'DDR4',    512, 'Gen 4 NVMe', 52.0, 'Aluminum', 1.29, 114990, 40],
            ['A12M',               'ci7-1260p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.29, 99990,  0],
            ['A13M',               'ci7-1360p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.29, 104990, 0],
        ],

        // ── Prestige 16 ──
        'Prestige 16': [
            ['A12U',               'ci7-12700h', null,       'd16-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 1.70, 119990, 0],
            ['A12M',               'ci7-1260p',  null,       'd16-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 1.70, 109990, 0],
            ['A13V',               'ci7-13700h', 'rtx4060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.10, 179990, 100],
            ['Studio A13V',        'ci9-13900h', 'rtx4070',  'd16-uhd-miniled-120',32, 'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.10, 229990, 100],
        ],

        // ── Prestige AI ──
        'Prestige AI': [
            ['Evo',                'cu7-258v',   null,       'd14-oled-2.8k-120', 32,  'LPDDR5X', 1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.20, 149990, 0],
            ['A2H',                'cu7-255h',   null,       'd14-oled-2.8k-120', 32,  'LPDDR5X', 1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.20, 139990, 0],
            ['AI+',                'rai9-hx370', null,       'd14-oled-2.8k-120', 32,  'LPDDR5X', 1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.20, 159990, 0],
            ['A16 AI+',            'rai9-365',   null,       'd16-wqxga-ips-165', 32,  'LPDDR5X', 1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 1.90, 149990, 0],
        ],

        // ── Summit (umbrella) ──
        'Summit': [
            ['E13 Flip',           'ci7-1165g7', null,       'd13-fhd-ips-60',    16,  'DDR4',   1000, 'Gen 3 NVMe', 55.0, 'Aluminum', 1.35, 109990, 0],
            ['E13 Evo',            'ci7-1195g7', null,       'd13-fhd-ips-60',    16,  'DDR4',   1000, 'Gen 3 NVMe', 55.0, 'Aluminum', 1.35, 114990, 0],
            ['E14 Evo',            'ci7-1260p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.40, 119990, 0],
            ['E16 Evo',            'ci7-1280p',  null,       'd16-wuxga-ips-60',  16,  'DDR5',   1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 139990, 0],
            ['E16 Flip',           'ci7-1280p',  null,       'd16-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.10, 144990, 0],
        ],

        // ── Summit E13 ──
        'Summit E13': [
            ['A11MT',              'ci7-1165g7', null,       'd13-fhd-ips-60',    16,  'DDR4',    512, 'Gen 3 NVMe', 51.0, 'Aluminum', 1.30, 99990,  0],
            ['A12MT',              'ci7-1260p',  null,       'd13-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 53.0, 'Aluminum', 1.30, 109990, 0],
            ['A13MT',              'ci7-1360p',  null,       'd13-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 53.0, 'Aluminum', 1.30, 114990, 0],
        ],

        // ── Summit E14 ──
        'Summit E14': [
            ['A11M',               'ci7-1165g7', null,       'd14-fhd-ips-60',    16,  'DDR4',    512, 'Gen 3 NVMe', 52.0, 'Aluminum', 1.29, 99990,  0],
            ['A12M',               'ci7-1260p',  null,       'd14-fhd-ips-60',    16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.40, 119990, 0],
            ['Evo A13M',           'ci7-1360p',  null,       'd14-fhd-ips-60',    16,  'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.40, 129990, 0],
        ],

        // ── Summit E16 ──
        'Summit E16': [
            ['A11M',               'ci7-11800h', null,       'd16-wuxga-ips-60',  16,  'DDR4',    512, 'Gen 3 NVMe', 82.0, 'Aluminum', 2.00, 119990, 0],
            ['A12M',               'ci7-12700h', null,       'd16-wuxga-ips-60',  16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 129990, 0],
            ['A13M',               'ci7-13700h', null,       'd16-wuxga-ips-60',  16,  'DDR5',   1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 139990, 0],
            ['A13V',               'ci7-13700h', 'rtx4060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.10, 179990, 100],
        ],

        // ── Summit Flip ──
        'Summit Flip': [
            ['E13FlipEvo',         'ci7-1195g7', null,       'd13-fhd-ips-60',    16,  'DDR4',   1000, 'Gen 3 NVMe', 55.0, 'Aluminum', 1.35, 129990, 0],
            ['E14FlipEvo',         'ci7-1260p',  null,       'd14-fhd-ips-60',    16,  'DDR5',   1000, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.50, 139990, 0],
            ['E16FlipEvo',         'ci7-1280p',  null,       'd16-wuxga-ips-60',  16,  'DDR5',   1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.10, 159990, 0],
        ],

        // ── Creator (umbrella) ──
        'Creator': [
            ['M14 A13VE',          'ci7-13700h', 'rtx4050',  'd14-wuxga-ips-120', 16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.70, 134990, 80],
            ['M16 A12UC',          'ci7-12700h', 'rtx3050',  'd16-wuxga-ips-60',  16,  'DDR4',    512, 'Gen 4 NVMe', 53.5, 'Aluminum', 2.00, 109990, 40],
            ['M16 B12VE',          'ci7-12700h', 'rtx4050',  'd16-wqxga-ips-120', 16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 139990, 80],
            ['Z16P B12U',          'ci9-12900h', 'rtx3060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.40, 189990, 105],
            ['Z17HXStudio A13VGT', 'ci9-13950hx','rtx4080',  'd17-qhd-ips-240',   64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.70, 389990, 150],
        ],

        // ── Creator M Series ──
        'Creator M Series': [
            ['M14',                'ci7-13700h', 'rtx4050',  'd14-wuxga-ips-120', 16,  'DDR5',    512, 'Gen 4 NVMe', 72.0, 'Aluminum', 1.70, 134990, 80],
            ['M16',                'ci7-12700h', 'rtx4050',  'd16-wqxga-ips-120', 16,  'DDR5',    512, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 139990, 80],
            ['M17',                'ci7-12700h', 'rtx3060',  'd17-fhd-ips-144',   16,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 149990, 100],
        ],

        // ── Creator Z Series ──
        'Creator Z Series': [
            ['Z16',                'ci7-12700h', 'rtx3060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.40, 169990, 105],
            ['Z16P',               'ci9-12900h', 'rtx3060',  'd16-wqxga-ips-165', 32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.40, 189990, 105],
            ['Z17',                'ci9-12900h', 'rtx3080ti','d17-qhd-ips-165',   64,  'DDR5',   2000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.80, 349990, 150],
        ],

        // ── CreatorPro (umbrella) ──
        'CreatorPro': [
            ['M16',                'ci7-12700h', 'rtxa3000', 'd16-wqxga-ips-120', 32,  'DDR5',   1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 199990, 80],
            ['M17',                'ci7-12700h', 'rtxa3000', 'd17-fhd-ips-144',   32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 209990, 80],
            ['Z16P',               'ci9-12900h', 'rtxa5000', 'd16-wqxga-ips-165', 64,  'DDR5',   2000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.40, 329990, 140],
            ['Z17HXStudio',        'ci9-13980hx','rtxa5500', 'd17-uhd-ips-120',   64,  'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 399990, 150],
        ],

        // ── CreatorPro M Series ──
        'CreatorPro M Series': [
            ['M16 A12U',           'ci7-12700h', 'rtxa2000', 'd16-wqxga-ips-120', 32,  'DDR5',   1000, 'Gen 4 NVMe', 82.0, 'Aluminum', 2.00, 189990, 60],
            ['M17 A12U',           'ci7-12700h', 'rtxa2000', 'd17-fhd-ips-144',   32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 199990, 60],
            ['M17 A13',            'ci7-13700h', 'rtxa3000', 'd17-fhd-ips-144',   32,  'DDR5',   1000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.30, 219990, 80],
        ],

        // ── CreatorPro Z Series ──
        'CreatorPro Z Series': [
            ['Z16P B12U',          'ci9-12900h', 'rtxa5000', 'd16-wqxga-ips-165', 64,  'DDR5',   2000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.40, 329990, 140],
            ['Z17 A12U',           'ci9-12900h', 'rtxa5000', 'd17-qhd-ips-165',   64,  'DDR5',   2000, 'Gen 4 NVMe', 90.0, 'Aluminum', 2.80, 349990, 140],
            ['Z17HXStudio A13VKT', 'ci9-13980hx','rtxa5500', 'd17-uhd-ips-120',   64,  'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 2.80, 399990, 150],
        ],

        // ── CreatorPro X Series ──
        'CreatorPro X Series': [
            ['X17',                'ci9-12900hx','rtxa5500', 'd17-uhd-ips-120',   64,  'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.00, 449990, 150],
            ['X18',                'ci9-13980hx','rtxa5500', 'd18-uhd-miniled-120',64, 'DDR5',   2000, 'Gen 4 NVMe', 99.9, 'Aluminum', 3.20, 499990, 150],
        ],
    };

    // Temp CPU key used for Creator Z17HXStudio that needs ci9-13950hx
    CPU['ci9-13950hx'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i9', cpuGeneration:'13th Gen', cpuSuffix:'HX', totalCores:24, totalThreads:32, tdpWatts:55, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' };
    // Prestige 14 A10SC used ci7-10710u
    CPU['ci7-10710u'] = { cpuBrand:'Intel', cpuFamily:'Intel Core i7', cpuGeneration:'10th Gen', cpuSuffix:'U', totalCores:6, totalThreads:12, tdpWatts:15, intGpuBrand:'Intel', intGpuFamily:'Intel UHD', intGpuModel:'UHD Graphics' };

    window._MSIDB_PART1 = { CPU, DGPU, DISP, FAMILY_CATEGORIES, MODELS };

})();

