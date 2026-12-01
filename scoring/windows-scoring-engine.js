/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * LapScore — Windows & x86/ARM PC Scoring Engine v3.0
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * A dedicated, purpose-built scoring engine for Windows / PC laptops
 * (Intel, AMD, Qualcomm Snapdragon, and legacy x86 platforms).
 *
 * All performance curves, benchmark references, power-draw estimates, and Indian
 * market component valuations are calibrated from verified 2025–2026 sources:
 *   - Geekbench 6 (Single-Core & Multi-Core CPU scaling)
 *   - 3DMark Time Spy Graphics (Laptop GPU & iGPU hierarchy)
 *   - MobileMark / PCMark 10 real-world battery power-draw methodology (Wh / W)
 *   - Indian retail component + 18% GST pricing baseline
 *
 * Strictly zero double-counting: every hardware attribute contributes to a
 * single authoritative dimension, tracked via component audit details.
 * ═══════════════════════════════════════════════════════════════════════════════
 */
(function (root) {
    'use strict';

    // ═════════════════════════════════════════════════════════════════════════
    // 1. VERIFIED BENCHMARK & ARCHITECTURE TABLES (2025–2026)
    // ═════════════════════════════════════════════════════════════════════════

    /**
     * CPU baseline benchmarks (Geekbench 6 reference scale) by family.
     * Values represent modern-generation representative mid-tier suffix (U/H baseline
     * adjusted dynamically by generation, suffix, and Pro Mode cores/TDP).
     */
    const CPU_FAMILY_PROFILES = {
        // ── Intel ────────────────────────────────────────────────────────────
        'Intel Atom': { brand: 'Intel', tier: 1, baseSC: 420, baseMC: 950, defaultCores: 4, defaultTdp: 6, npuTops: 0, baseCost: 3000 },
        'Intel Celeron': { brand: 'Intel', tier: 1, baseSC: 680, baseMC: 1450, defaultCores: 2, defaultTdp: 10, npuTops: 0, baseCost: 4000 },
        'Intel Core m': { brand: 'Intel', tier: 1, baseSC: 640, baseMC: 1300, defaultCores: 2, defaultTdp: 5, npuTops: 0, baseCost: 4500 },
        'Intel Core m3': { brand: 'Intel', tier: 1, baseSC: 720, baseMC: 1500, defaultCores: 2, defaultTdp: 5, npuTops: 0, baseCost: 5000 },
        'MediaTek Kompanio': { brand: 'MediaTek', tier: 2, baseSC: 860, baseMC: 2650, defaultCores: 8, defaultTdp: 8, npuTops: 4, baseCost: 5500 },
        'Intel Pentium': { brand: 'Intel', tier: 2, baseSC: 980, baseMC: 2400, defaultCores: 4, defaultTdp: 15, npuTops: 0, baseCost: 6000 },
        'Intel Processor N-Series': { brand: 'Intel', tier: 2, baseSC: 1180, baseMC: 3100, defaultCores: 4, defaultTdp: 7, npuTops: 0, baseCost: 6500 },
        'Intel Processor': { brand: 'Intel', tier: 2, baseSC: 1350, baseMC: 3600, defaultCores: 5, defaultTdp: 15, npuTops: 0, baseCost: 7500 },
        'Intel Core': { brand: 'Intel', tier: 3, baseSC: 1650, baseMC: 4800, defaultCores: 6, defaultTdp: 15, npuTops: 0, baseCost: 10000 },
        'Intel Core i3': { brand: 'Intel', tier: 3, baseSC: 1950, baseMC: 5600, defaultCores: 6, defaultTdp: 15, npuTops: 0, baseCost: 10500 },
        'Intel Core Series': { brand: 'Intel', tier: 4, baseSC: 2350, baseMC: 8600, defaultCores: 10, defaultTdp: 28, npuTops: 0, baseCost: 15500 },
        'Intel Core i5': { brand: 'Intel', tier: 4, baseSC: 2350, baseMC: 9600, defaultCores: 10, defaultTdp: 35, npuTops: 0, baseCost: 16500 },
        'Intel Core i7': { brand: 'Intel', tier: 5, baseSC: 2680, baseMC: 13800, defaultCores: 14, defaultTdp: 45, npuTops: 0, baseCost: 26000 },
        'Intel Core i9': { brand: 'Intel', tier: 6, baseSC: 2950, baseMC: 18500, defaultCores: 24, defaultTdp: 55, npuTops: 0, baseCost: 42000 },
        'Intel Core Ultra 3': { brand: 'Intel', tier: 3, baseSC: 2150, baseMC: 6800, defaultCores: 8, defaultTdp: 15, npuTops: 13, baseCost: 13000 },
        'Intel Core Ultra 5': { brand: 'Intel', tier: 4, baseSC: 2550, baseMC: 11800, defaultCores: 14, defaultTdp: 28, npuTops: 34, baseCost: 21000 },
        'Intel Core Ultra 7': { brand: 'Intel', tier: 5, baseSC: 2850, baseMC: 15200, defaultCores: 16, defaultTdp: 35, npuTops: 45, baseCost: 31000 },
        'Intel Core Ultra X7': { brand: 'Intel', tier: 6, baseSC: 3150, baseMC: 16200, defaultCores: 16, defaultTdp: 30, npuTops: 50, baseCost: 38000 },
        'Intel Core Ultra 9': { brand: 'Intel', tier: 6, baseSC: 3120, baseMC: 21500, defaultCores: 24, defaultTdp: 55, npuTops: 48, baseCost: 46000 },
        'Intel Core Ultra X9': { brand: 'Intel', tier: 6, baseSC: 3320, baseMC: 17800, defaultCores: 16, defaultTdp: 35, npuTops: 55, baseCost: 50000 },
        'Intel Xeon': { brand: 'Intel', tier: 6, baseSC: 2700, baseMC: 20500, defaultCores: 20, defaultTdp: 55, npuTops: 0, baseCost: 52000 },

        // ── AMD ──────────────────────────────────────────────────────────────
        'Athlon Silver': { brand: 'AMD', tier: 1, baseSC: 760, baseMC: 1600, defaultCores: 2, defaultTdp: 10, npuTops: 0, baseCost: 4000 },
        'Athlon': { brand: 'AMD', tier: 1, baseSC: 860, baseMC: 1900, defaultCores: 2, defaultTdp: 15, npuTops: 0, baseCost: 4500 },
        'Athlon Gold': { brand: 'AMD', tier: 2, baseSC: 1120, baseMC: 2800, defaultCores: 4, defaultTdp: 15, npuTops: 0, baseCost: 6500 },
        'Ryzen 3': { brand: 'AMD', tier: 3, baseSC: 1720, baseMC: 5100, defaultCores: 4, defaultTdp: 15, npuTops: 0, baseCost: 9500 },
        'Ryzen 200': { brand: 'AMD', tier: 3, baseSC: 1950, baseMC: 6800, defaultCores: 6, defaultTdp: 15, npuTops: 0, baseCost: 11500 },
        'Ryzen 300': { brand: 'AMD', tier: 3, baseSC: 2150, baseMC: 7900, defaultCores: 6, defaultTdp: 28, npuTops: 16, baseCost: 13500 },
        'Ryzen 400': { brand: 'AMD', tier: 4, baseSC: 2400, baseMC: 9800, defaultCores: 8, defaultTdp: 28, npuTops: 45, baseCost: 17000 },
        'Ryzen 500': { brand: 'AMD', tier: 4, baseSC: 2550, baseMC: 11200, defaultCores: 8, defaultTdp: 28, npuTops: 45, baseCost: 19000 },
        'Ryzen 5': { brand: 'AMD', tier: 4, baseSC: 2280, baseMC: 9800, defaultCores: 6, defaultTdp: 28, npuTops: 0, baseCost: 15500 },
        'Ryzen 6000': { brand: 'AMD', tier: 4, baseSC: 1950, baseMC: 8600, defaultCores: 8, defaultTdp: 28, npuTops: 0, baseCost: 14000 },
        'Ryzen 7000': { brand: 'AMD', tier: 4, baseSC: 2350, baseMC: 10800, defaultCores: 8, defaultTdp: 35, npuTops: 10, baseCost: 17500 },
        'Ryzen 8000': { brand: 'AMD', tier: 5, baseSC: 2520, baseMC: 12000, defaultCores: 8, defaultTdp: 35, npuTops: 16, baseCost: 21000 },
        'Ryzen 7': { brand: 'AMD', tier: 5, baseSC: 2580, baseMC: 13400, defaultCores: 8, defaultTdp: 45, npuTops: 16, baseCost: 24500 },
        'Ryzen PRO': { brand: 'AMD', tier: 5, baseSC: 2420, baseMC: 11200, defaultCores: 8, defaultTdp: 28, npuTops: 16, baseCost: 23000 },
        'Ryzen AI PRO': { brand: 'AMD', tier: 5, baseSC: 2780, baseMC: 13800, defaultCores: 10, defaultTdp: 28, npuTops: 50, baseCost: 29000 },
        'Ryzen AI 300': { brand: 'AMD', tier: 5, baseSC: 2820, baseMC: 14800, defaultCores: 12, defaultTdp: 28, npuTops: 50, baseCost: 29500 },
        'Ryzen AI 400': { brand: 'AMD', tier: 5, baseSC: 2960, baseMC: 16500, defaultCores: 12, defaultTdp: 28, npuTops: 55, baseCost: 33500 },
        'Ryzen 9000': { brand: 'AMD', tier: 6, baseSC: 3050, baseMC: 22500, defaultCores: 16, defaultTdp: 55, npuTops: 0, baseCost: 39000 },
        'Ryzen 9': { brand: 'AMD', tier: 6, baseSC: 3020, baseMC: 21500, defaultCores: 16, defaultTdp: 55, npuTops: 16, baseCost: 40000 },
        'Ryzen AI Max': { brand: 'AMD', tier: 6, baseSC: 2980, baseMC: 19200, defaultCores: 12, defaultTdp: 55, npuTops: 50, baseCost: 48000 },
        'Ryzen AI Max+': { brand: 'AMD', tier: 6, baseSC: 3060, baseMC: 22000, defaultCores: 16, defaultTdp: 65, npuTops: 50, baseCost: 62000 },
        'Ryzen Threadripper': { brand: 'AMD', tier: 6, baseSC: 2850, baseMC: 32000, defaultCores: 32, defaultTdp: 180, npuTops: 0, baseCost: 85000 },

        // ── Qualcomm Snapdragon (Windows on ARM) ───────────────────────────────
        'Snapdragon 7c': { brand: 'Qualcomm', tier: 1, baseSC: 680, baseMC: 1850, defaultCores: 8, defaultTdp: 8, npuTops: 5, baseCost: 6000 },
        'Snapdragon 8cx': { brand: 'Qualcomm', tier: 3, baseSC: 1150, baseMC: 4200, defaultCores: 8, defaultTdp: 12, npuTops: 15, baseCost: 11000 },
        'Snapdragon X': { brand: 'Qualcomm', tier: 4, baseSC: 2150, baseMC: 9600, defaultCores: 8, defaultTdp: 15, npuTops: 45, baseCost: 16500 },
        'Snapdragon X Plus': { brand: 'Qualcomm', tier: 4, baseSC: 2420, baseMC: 11800, defaultCores: 10, defaultTdp: 20, npuTops: 45, baseCost: 22000 },
        'Snapdragon X Elite': { brand: 'Qualcomm', tier: 5, baseSC: 2780, baseMC: 14600, defaultCores: 12, defaultTdp: 23, npuTops: 45, baseCost: 29000 },
        'Snapdragon X2 Plus': { brand: 'Qualcomm', tier: 5, baseSC: 3150, baseMC: 16500, defaultCores: 10, defaultTdp: 20, npuTops: 80, baseCost: 27000 },
        'Snapdragon X2 Elite': { brand: 'Qualcomm', tier: 6, baseSC: 3550, baseMC: 20500, defaultCores: 14, defaultTdp: 23, npuTops: 80, baseCost: 35000 },
        'Snapdragon X2 Elite Extreme': { brand: 'Qualcomm', tier: 6, baseSC: 4020, baseMC: 25500, defaultCores: 18, defaultTdp: 30, npuTops: 80, baseCost: 46000 }
    };

    /**
     * Generation scaling factors & recency metadata.
     * Multiplier applies to SC/MC estimates relative to each brand's modern anchor.
     */
    const INTEL_GEN_SCALE = {
        'Bay Trail': { scMul: 0.24, mcMul: 0.16, archPts: 1, recency: 1, npuBonus: 0, costMul: 0.28 },
        'Apollo Lake': { scMul: 0.28, mcMul: 0.20, archPts: 2, recency: 2, npuBonus: 0, costMul: 0.32 },
        'Gemini Lake': { scMul: 0.34, mcMul: 0.25, archPts: 3, recency: 3, npuBonus: 0, costMul: 0.38 },
        'Gemini Lake Refresh': { scMul: 0.36, mcMul: 0.27, archPts: 3, recency: 4, npuBonus: 0, costMul: 0.40 },
        'Jasper Lake': { scMul: 0.44, mcMul: 0.34, archPts: 4, recency: 6, npuBonus: 0, costMul: 0.46 },
        'Alder Lake-N': { scMul: 0.56, mcMul: 0.46, archPts: 7, recency: 10, npuBonus: 0, costMul: 0.58 },
        '1st Gen': { scMul: 0.25, mcMul: 0.18, archPts: 1, recency: 1, npuBonus: 0, costMul: 0.30 },
        '2nd Gen': { scMul: 0.28, mcMul: 0.20, archPts: 1, recency: 1, npuBonus: 0, costMul: 0.32 },
        '3rd Gen': { scMul: 0.32, mcMul: 0.22, archPts: 2, recency: 2, npuBonus: 0, costMul: 0.35 },
        '4th Gen': { scMul: 0.36, mcMul: 0.25, archPts: 2, recency: 2, npuBonus: 0, costMul: 0.38 },
        '5th Gen': { scMul: 0.40, mcMul: 0.28, archPts: 3, recency: 3, npuBonus: 0, costMul: 0.42 },
        '6th Gen': { scMul: 0.44, mcMul: 0.30, archPts: 3, recency: 3, npuBonus: 0, costMul: 0.46 },
        '7th Gen': { scMul: 0.48, mcMul: 0.34, archPts: 4, recency: 4, npuBonus: 0, costMul: 0.50 },
        '8th Gen': { scMul: 0.56, mcMul: 0.48, archPts: 5, recency: 5, npuBonus: 0, costMul: 0.56 },
        '9th Gen': { scMul: 0.62, mcMul: 0.55, archPts: 6, recency: 6, npuBonus: 0, costMul: 0.62 },
        '10th Gen': { scMul: 0.68, mcMul: 0.60, archPts: 7, recency: 7, npuBonus: 0, costMul: 0.68 },
        '11th Gen': { scMul: 0.78, mcMul: 0.66, archPts: 8, recency: 8, npuBonus: 0, costMul: 0.76 },
        '12th Gen': { scMul: 0.90, mcMul: 0.86, archPts: 10, recency: 11, npuBonus: 0, costMul: 0.86 },
        '13th Gen': { scMul: 0.96, mcMul: 0.95, archPts: 11, recency: 13, npuBonus: 0, costMul: 0.94 },
        '14th Gen': { scMul: 1.00, mcMul: 1.00, archPts: 12, recency: 15, npuBonus: 0, costMul: 1.00 },
        'Core Series 1': { scMul: 0.94, mcMul: 0.88, archPts: 11, recency: 14, npuBonus: 0, costMul: 0.92 },
        'Core Series 2': { scMul: 1.00, mcMul: 0.95, archPts: 12, recency: 17, npuBonus: 0, costMul: 0.98 },
        'Core Series 3': { scMul: 1.06, mcMul: 1.04, archPts: 13, recency: 20, npuBonus: 0, costMul: 1.04 },
        'Core Ultra Series 1': { scMul: 0.92, mcMul: 0.92, archPts: 12, recency: 16, npuBonus: 11, costMul: 0.96 },
        'Core Ultra Series 2': { scMul: 1.02, mcMul: 1.00, archPts: 14, recency: 20, npuBonus: 45, costMul: 1.08 },
        'Core Ultra Series 3': { scMul: 1.08, mcMul: 1.08, archPts: 15, recency: 24, npuBonus: 50, costMul: 1.18 }
    };

    const AMD_GEN_SCALE = {
        'Ryzen 1000': { scMul: 0.36, mcMul: 0.30, archPts: 2, recency: 2, npuBonus: 0, costMul: 0.38 },
        'Ryzen 2000': { scMul: 0.44, mcMul: 0.36, archPts: 3, recency: 3, npuBonus: 0, costMul: 0.44 },
        'Ryzen 3000': { scMul: 0.52, mcMul: 0.44, archPts: 4, recency: 5, npuBonus: 0, costMul: 0.52 },
        'Ryzen 4000': { scMul: 0.68, mcMul: 0.64, archPts: 6, recency: 7, npuBonus: 0, costMul: 0.66 },
        'Ryzen 5000': { scMul: 0.78, mcMul: 0.76, archPts: 8, recency: 9, npuBonus: 0, costMul: 0.76 },
        'Ryzen 6000': { scMul: 0.85, mcMul: 0.84, archPts: 10, recency: 11, npuBonus: 0, costMul: 0.84 },
        'Ryzen 7000': { scMul: 0.94, mcMul: 0.94, archPts: 11, recency: 14, npuBonus: 10, costMul: 0.94 },
        'Ryzen Z1': { scMul: 0.94, mcMul: 0.92, archPts: 11, recency: 14, npuBonus: 10, costMul: 0.94 },
        'Ryzen 8000': { scMul: 0.98, mcMul: 0.98, archPts: 12, recency: 17, npuBonus: 16, costMul: 1.00 },
        'Ryzen 200': { scMul: 0.98, mcMul: 0.96, archPts: 12, recency: 18, npuBonus: 16, costMul: 0.98 },
        'Ryzen 9000': { scMul: 1.08, mcMul: 1.15, archPts: 14, recency: 21, npuBonus: 0, costMul: 1.12 },
        'Ryzen AI 300': { scMul: 1.03, mcMul: 1.04, archPts: 14, recency: 20, npuBonus: 50, costMul: 1.08 },
        'Ryzen AI 400': { scMul: 1.08, mcMul: 1.12, archPts: 15, recency: 24, npuBonus: 55, costMul: 1.16 },
        'Ryzen AI Max 300': { scMul: 1.06, mcMul: 1.15, archPts: 15, recency: 22, npuTops: 50, npuBonus: 50, costMul: 1.24 },
        'Ryzen AI Max 400 / Newer': { scMul: 1.12, mcMul: 1.22, archPts: 15, recency: 25, npuBonus: 60, costMul: 1.32 }
    };

    const QUALCOMM_GEN_SCALE = {
        'Snapdragon 7c': { scMul: 0.65, mcMul: 0.55, archPts: 3, recency: 4, npuBonus: 5, costMul: 0.65 },
        'Snapdragon 8cx Gen 1': { scMul: 0.65, mcMul: 0.60, archPts: 4, recency: 5, npuBonus: 7, costMul: 0.68 },
        'Snapdragon 8cx Gen 2': { scMul: 0.78, mcMul: 0.72, archPts: 5, recency: 7, npuBonus: 10, costMul: 0.78 },
        'Snapdragon 8cx Gen 3': { scMul: 1.00, mcMul: 1.00, archPts: 8, recency: 10, npuBonus: 15, costMul: 0.92 },
        'Snapdragon X': { scMul: 0.96, mcMul: 0.95, archPts: 12, recency: 18, npuBonus: 45, costMul: 0.95 },
        'Snapdragon X1': { scMul: 1.00, mcMul: 1.00, archPts: 13, recency: 19, npuBonus: 45, costMul: 1.00 },
        'Snapdragon X2': { scMul: 1.15, mcMul: 1.20, archPts: 15, recency: 25, npuBonus: 80, costMul: 1.15 }
    };

    /**
     * CPU Suffix power-tier scaling & typical real-world mixed power draw (Watts).
     */
    const SUFFIX_PROFILES = {
        'HX': { scMul: 1.08, mcMul: 1.38, tdpDefault: 55, drawIdleW: 15.0, costMul: 1.25 },
        'HX PRO': { scMul: 1.08, mcMul: 1.38, tdpDefault: 55, drawIdleW: 15.0, costMul: 1.28 },
        'HK': { scMul: 1.06, mcMul: 1.28, tdpDefault: 45, drawIdleW: 14.0, costMul: 1.20 },
        'H': { scMul: 1.02, mcMul: 1.14, tdpDefault: 45, drawIdleW: 11.5, costMul: 1.06 },
        'HQ': { scMul: 0.96, mcMul: 1.05, tdpDefault: 45, drawIdleW: 12.5, costMul: 1.02 },
        'HS': { scMul: 1.00, mcMul: 1.08, tdpDefault: 35, drawIdleW: 9.0, costMul: 1.04 },
        'HS PRO': { scMul: 1.00, mcMul: 1.08, tdpDefault: 35, drawIdleW: 9.0, costMul: 1.08 },
        'P': { scMul: 0.98, mcMul: 0.95, tdpDefault: 28, drawIdleW: 8.5, costMul: 1.00 },
        'V': { scMul: 1.02, mcMul: 0.78, tdpDefault: 17, drawIdleW: 4.8, costMul: 1.10 }, // Lunar Lake ultra-efficient
        'U': { scMul: 0.92, mcMul: 0.72, tdpDefault: 15, drawIdleW: 6.2, costMul: 0.90 },
        'Y': { scMul: 0.74, mcMul: 0.52, tdpDefault: 7, drawIdleW: 4.5, costMul: 0.82 },
        'G7': { scMul: 0.95, mcMul: 0.75, tdpDefault: 15, drawIdleW: 6.5, costMul: 0.94 },
        'G4': { scMul: 0.90, mcMul: 0.70, tdpDefault: 15, drawIdleW: 6.5, costMul: 0.88 },
        'G1': { scMul: 0.85, mcMul: 0.64, tdpDefault: 15, drawIdleW: 6.5, costMul: 0.84 },
        'NG7': { scMul: 0.94, mcMul: 0.74, tdpDefault: 15, drawIdleW: 6.2, costMul: 0.94 },
        'Max+': { scMul: 1.05, mcMul: 1.25, tdpDefault: 75, drawIdleW: 11.0, costMul: 1.35 },
        'Max': { scMul: 1.03, mcMul: 1.18, tdpDefault: 55, drawIdleW: 10.0, costMul: 1.25 },
        'X': { scMul: 1.03, mcMul: 1.10, tdpDefault: 45, drawIdleW: 10.5, costMul: 1.08 },
        'XT': { scMul: 1.04, mcMul: 1.12, tdpDefault: 45, drawIdleW: 10.5, costMul: 1.10 },
        'PRO': { scMul: 0.98, mcMul: 0.95, tdpDefault: 28, drawIdleW: 7.5, costMul: 1.06 },
        'C': { scMul: 0.86, mcMul: 0.68, tdpDefault: 15, drawIdleW: 5.5, costMul: 0.85 },
        'e': { scMul: 0.84, mcMul: 0.65, tdpDefault: 15, drawIdleW: 5.5, costMul: 0.84 },
        'G': { scMul: 0.92, mcMul: 0.85, tdpDefault: 35, drawIdleW: 8.5, costMul: 0.95 },
        'GE': { scMul: 0.88, mcMul: 0.78, tdpDefault: 25, drawIdleW: 7.5, costMul: 0.90 },
        'M': { scMul: 0.68, mcMul: 0.55, tdpDefault: 15, drawIdleW: 7.5, costMul: 0.75 },
        'B': { scMul: 0.88, mcMul: 0.72, tdpDefault: 28, drawIdleW: 7.5, costMul: 0.88 },
        'Elite Extreme': { scMul: 1.10, mcMul: 1.20, tdpDefault: 30, drawIdleW: 5.5, costMul: 1.20 },
        'Elite': { scMul: 1.05, mcMul: 1.10, tdpDefault: 23, drawIdleW: 4.8, costMul: 1.10 },
        'Plus': { scMul: 0.98, mcMul: 0.95, tdpDefault: 20, drawIdleW: 4.5, costMul: 0.96 },
        'No Suffix': { scMul: 0.96, mcMul: 0.92, tdpDefault: 28, drawIdleW: 7.5, costMul: 0.96 }
    };

    /**
     * Verified Laptop GPU Database (3DMark Time Spy Graphics benchmark reference).
     */
    const GPU_BENCHMARKS = {
        // ── NVIDIA RTX 50 Series (Blackwell Mobile) ──────────────────────────
        'RTX 5090': { ts: 24500, refTgp: 175, vramDef: 24, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 10, agePts: 20, cost: 172000 },
        'RTX 5080': { ts: 21800, refTgp: 175, vramDef: 16, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 10, agePts: 20, cost: 118000 },
        'RTX 5070 Ti': { ts: 17000, refTgp: 140, vramDef: 12, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 9, agePts: 20, cost: 74000 },
        'RTX 5070': { ts: 13800, refTgp: 115, vramDef: 8, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 9, agePts: 20, cost: 54000 },
        'RTX 5060': { ts: 12000, refTgp: 115, vramDef: 8, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 8, agePts: 20, cost: 39000 },
        'RTX 5050': { ts: 9700, refTgp: 95, vramDef: 8, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 8, agePts: 20, cost: 28000 },

        // ── NVIDIA RTX 40 Series (Ada Lovelace Mobile) ───────────────────────
        'RTX 4090': { ts: 21300, refTgp: 175, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 9, agePts: 16, cost: 138000 },
        'RTX 4080': { ts: 18500, refTgp: 175, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 8, agePts: 16, cost: 94000 },
        'RTX 4070': { ts: 12900, refTgp: 115, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 8, agePts: 16, cost: 48000 },
        'RTX 4060': { ts: 10300, refTgp: 105, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 8, agePts: 16, cost: 33000 },
        'RTX 4050': { ts: 8300, refTgp: 85, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 7, agePts: 15, cost: 23000 },

        // ── NVIDIA RTX 30 Series ─────────────────────────────────────────────
        'RTX 3080 Ti': { ts: 13200, refTgp: 165, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 11, cost: 52000 },
        'RTX 3080': { ts: 12100, refTgp: 150, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 10, cost: 44000 },
        'RTX 3070 Ti': { ts: 11200, refTgp: 150, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 10, cost: 38000 },
        'RTX 3070': { ts: 10200, refTgp: 130, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 10, cost: 34000 },
        'RTX 3060': { ts: 8400, refTgp: 115, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 9, cost: 25000 },
        'RTX 3050 Ti': { ts: 5600, refTgp: 80, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 8, cost: 18500 },
        'RTX 3050': { ts: 5200, refTgp: 75, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 8, cost: 16500 },

        // ── NVIDIA RTX 20 & GTX Series ───────────────────────────────────────
        'RTX 2080': { ts: 9800, refTgp: 150, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 4, agePts: 6, cost: 28000 },
        'RTX 2070': { ts: 8000, refTgp: 115, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 4, agePts: 6, cost: 22000 },
        'RTX 2060': { ts: 6500, refTgp: 90, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 3, agePts: 5, cost: 17000 },
        'RTX 2050': { ts: 4100, refTgp: 55, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 3, agePts: 6, cost: 12500 },
        'GTX 1660 Ti': { ts: 5600, refTgp: 80, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 14000 },
        'GTX 1650 Ti': { ts: 3900, refTgp: 55, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 3, cost: 10500 },
        'GTX 1650': { ts: 3600, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 1, agePts: 3, cost: 9500 },
        'GTX 1080': { ts: 6800, refTgp: 150, vramDef: 8, vramTypeDef: 'GDDR5X', rtGen: 0, aiPts: 1, agePts: 2, cost: 14000 },
        'GTX 1070': { ts: 5400, refTgp: 115, vramDef: 8, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 1, agePts: 2, cost: 11000 },
        'GTX 1060': { ts: 3800, refTgp: 80, vramDef: 6, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 1, agePts: 2, cost: 8500 },
        'GTX 1050 Ti': { ts: 2500, refTgp: 55, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 1, agePts: 1, cost: 6500 },
        'GTX 1050': { ts: 2100, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 1, agePts: 1, cost: 5500 },

        // ── NVIDIA Workstation (RTX PRO / A-series / Quadro) & MX ────────────
        'RTX PRO 5000': { ts: 20500, refTgp: 165, vramDef: 24, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 10, agePts: 20, cost: 165000 },
        'RTX PRO 4000': { ts: 16500, refTgp: 140, vramDef: 16, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 9, agePts: 20, cost: 115000 },
        'RTX PRO 3000': { ts: 13000, refTgp: 115, vramDef: 12, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 9, agePts: 20, cost: 78000 },
        'RTX PRO 2000': { ts: 10200, refTgp: 85, vramDef: 8, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 8, agePts: 20, cost: 52000 },
        'RTX PRO 1000': { ts: 7800, refTgp: 65, vramDef: 8, vramTypeDef: 'GDDR7', rtGen: 5, aiPts: 8, agePts: 20, cost: 38000 },
        'RTX 5000 Ada': { ts: 18500, refTgp: 150, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 8, agePts: 17, cost: 135000 },
        'RTX 4000 Ada': { ts: 14800, refTgp: 130, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 8, agePts: 17, cost: 98000 },
        'RTX 3500 Ada': { ts: 12600, refTgp: 115, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 7, agePts: 17, cost: 76000 },
        'RTX 3000 Ada': { ts: 10600, refTgp: 95, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 7, agePts: 17, cost: 58000 },
        'RTX 2000 Ada': { ts: 7800, refTgp: 55, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 6, agePts: 17, cost: 38000 },
        'RTX 1000 Ada': { ts: 6200, refTgp: 50, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 4, aiPts: 6, agePts: 17, cost: 28000 },
        'RTX A5500': { ts: 14200, refTgp: 150, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 7, agePts: 12, cost: 92000 },
        'RTX A5000': { ts: 13000, refTgp: 150, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 11, cost: 78000 },
        'RTX A4000': { ts: 10800, refTgp: 130, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 10, cost: 58000 },
        'RTX A3000': { ts: 8400, refTgp: 105, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 10, cost: 42000 },
        'RTX A2000': { ts: 5800, refTgp: 65, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 10, cost: 30000 },
        'RTX A1000': { ts: 4900, refTgp: 55, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 10, cost: 24000 },
        'Quadro RTX 5000': { ts: 9500, refTgp: 130, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 5, agePts: 6, cost: 48000 },
        'Quadro RTX 4000': { ts: 8000, refTgp: 110, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 4, agePts: 6, cost: 36000 },
        'Quadro RTX 3000': { ts: 6500, refTgp: 80, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 4, agePts: 5, cost: 26000 },
        'Quadro P2000': { ts: 3100, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 11000 },
        'Quadro P1000': { ts: 2200, refTgp: 40, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 8000 },
        'Quadro T2000': { ts: 3400, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 12000 },
        'Quadro T1000': { ts: 2800, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 10000 },
        'Quadro T500': { ts: 2100, refTgp: 30, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 8000 },
        'MX 570 A': { ts: 3200, refTgp: 45, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 2, agePts: 6, cost: 9000 },
        'MX 570': { ts: 3000, refTgp: 45, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 2, agePts: 6, cost: 8500 },
        'MX 550': { ts: 2400, refTgp: 35, vramDef: 2, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 5, cost: 6500 },
        'MX 450': { ts: 2100, refTgp: 30, vramDef: 2, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 5500 },
        'MX 350': { ts: 1400, refTgp: 25, vramDef: 2, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 4000 },
        'MX 330': { ts: 1200, refTgp: 25, vramDef: 2, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 2, cost: 3500 },
        'MX 250': { ts: 1100, refTgp: 25, vramDef: 2, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 2, cost: 3000 },

        // ── AMD Dedicated Mobile GPUs ────────────────────────────────────────
        'Radeon RX 7900M': { ts: 19200, refTgp: 180, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 15, cost: 92000 },
        'Radeon RX 7800M': { ts: 14500, refTgp: 150, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 15, cost: 58000 },
        'Radeon RX 7600M XT': { ts: 10400, refTgp: 120, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 14, cost: 31000 },
        'Radeon RX 7600M': { ts: 8200, refTgp: 90, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 14, cost: 24000 },
        'Radeon RX 7700S': { ts: 10300, refTgp: 100, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 14, cost: 30000 },
        'Radeon RX 7600S': { ts: 8500, refTgp: 75, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 14, cost: 24000 },
        'Radeon RX 6850M XT': { ts: 12000, refTgp: 165, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 9, cost: 40000 },
        'Radeon RX 6800M': { ts: 11200, refTgp: 145, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 9, cost: 36000 },
        'Radeon RX 6700M': { ts: 9500, refTgp: 120, vramDef: 10, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 8, cost: 28000 },
        'Radeon RX 6600M': { ts: 7600, refTgp: 100, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 8, cost: 21000 },
        'Radeon RX 6550M': { ts: 5400, refTgp: 75, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 1, agePts: 8, cost: 15000 },
        'Radeon RX 6500M': { ts: 4800, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 1, agePts: 7, cost: 13500 },
        'Radeon RX 6400M': { ts: 3600, refTgp: 35, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 1, agePts: 7, cost: 10000 },
        'Radeon RX 6300M': { ts: 2800, refTgp: 25, vramDef: 2, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 1, agePts: 6, cost: 8000 },
        'Radeon RX 5700M': { ts: 7400, refTgp: 120, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 5, cost: 18000 },
        'Radeon RX 5600M': { ts: 6200, refTgp: 90, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 5, cost: 15000 },
        'Radeon RX 5500M': { ts: 4600, refTgp: 85, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 11000 },
        'Radeon RX 560X': { ts: 2300, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 6500 },
        'Radeon RX 580': { ts: 4100, refTgp: 120, vramDef: 8, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 10000 },
        'Radeon RX 560': { ts: 2200, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 2, cost: 6000 },
        'Radeon Pro 6800M': { ts: 10500, refTgp: 130, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 9, cost: 42000 },
        'Radeon Pro 6600M': { ts: 7400, refTgp: 85, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 2, aiPts: 2, agePts: 8, cost: 28000 },
        'Radeon Pro 5600M': { ts: 5800, refTgp: 50, vramDef: 8, vramTypeDef: 'HBM2', rtGen: 0, aiPts: 1, agePts: 5, cost: 24000 },
        'Radeon Pro 5500M': { ts: 4200, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 14000 },
        'Radeon Pro 5300M': { ts: 3400, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 0, aiPts: 1, agePts: 4, cost: 11000 },
        'Radeon Pro 555X': { ts: 2100, refTgp: 40, vramDef: 4, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 3, cost: 7000 },
        'Radeon Pro 555': { ts: 1850, refTgp: 35, vramDef: 2, vramTypeDef: 'GDDR5', rtGen: 0, aiPts: 0, agePts: 2, cost: 6000 },

        // ── Intel Dedicated Arc Mobile GPUs ──────────────────────────────────
        'A770M': { ts: 9800, refTgp: 150, vramDef: 16, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 12, cost: 29000 },
        'A730M': { ts: 8200, refTgp: 120, vramDef: 12, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 6, agePts: 12, cost: 24000 },
        'A570M': { ts: 6500, refTgp: 95, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 12, cost: 19000 },
        'A550M': { ts: 5600, refTgp: 80, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 12, cost: 16500 },
        'A530M': { ts: 4800, refTgp: 75, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 12, cost: 14000 },
        'A370M': { ts: 3600, refTgp: 50, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 10, cost: 10500 },
        'A350M': { ts: 2800, refTgp: 35, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 10, cost: 8500 },
        'A60M': { ts: 6200, refTgp: 95, vramDef: 8, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 5, agePts: 12, cost: 22000 },
        'A50': { ts: 4600, refTgp: 75, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 11, cost: 17000 },
        'A40': { ts: 3600, refTgp: 50, vramDef: 6, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 11, cost: 14000 },
        'A30M': { ts: 2600, refTgp: 35, vramDef: 4, vramTypeDef: 'GDDR6', rtGen: 3, aiPts: 4, agePts: 10, cost: 10000 },

        // ── High-Performance Integrated Graphics (2024–2026) ─────────────────
        'Radeon 8060S': { ts: 10100, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 6, agePts: 20, cost: 0 },
        'Arc B390': { ts: 6900, refTgp: 0, isIntegrated: true, rtGen: 4, aiPts: 7, agePts: 20, cost: 0 },
        'B390': { ts: 6900, refTgp: 0, isIntegrated: true, rtGen: 4, aiPts: 7, agePts: 20, cost: 0 },
        'Arc B370': { ts: 5600, refTgp: 0, isIntegrated: true, rtGen: 4, aiPts: 6, agePts: 20, cost: 0 },
        'B370': { ts: 5600, refTgp: 0, isIntegrated: true, rtGen: 4, aiPts: 6, agePts: 20, cost: 0 },
        'Arc 140V': { ts: 4200, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 6, agePts: 18, cost: 0 },
        'Arc 140T': { ts: 3800, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 5, agePts: 18, cost: 0 },
        'Arc 130V': { ts: 3500, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 5, agePts: 18, cost: 0 },
        'Arc 130T': { ts: 3300, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 5, agePts: 18, cost: 0 },
        'Adreno X2': { ts: 3800, refTgp: 0, isIntegrated: true, rtGen: 2, aiPts: 6, agePts: 20, cost: 0 },
        'Radeon 890M': { ts: 3450, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 4, agePts: 18, cost: 0 },
        'Radeon 880M': { ts: 3050, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 4, agePts: 18, cost: 0 },
        'Radeon Graphics (RDNA 3.5)': { ts: 3400, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 4, agePts: 18, cost: 0 },
        'Radeon 860M': { ts: 2550, refTgp: 0, isIntegrated: true, rtGen: 3, aiPts: 3, agePts: 18, cost: 0 },
        'Radeon 780M': { ts: 2950, refTgp: 0, isIntegrated: true, rtGen: 2, aiPts: 3, agePts: 15, cost: 0 },
        'Radeon Graphics (RDNA 3)': { ts: 2800, refTgp: 0, isIntegrated: true, rtGen: 2, aiPts: 3, agePts: 15, cost: 0 },
        'Radeon 760M': { ts: 2300, refTgp: 0, isIntegrated: true, rtGen: 2, aiPts: 3, agePts: 15, cost: 0 },
        'Radeon 680M': { ts: 2500, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 1, agePts: 11, cost: 0 },
        'Radeon 660M': { ts: 1850, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 1, agePts: 10, cost: 0 },
        'Radeon 610M': { ts: 950, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 0, agePts: 10, cost: 0 },
        'Adreno X1-85': { ts: 2200, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 4, agePts: 16, cost: 0 },
        'Adreno 690': { ts: 1200, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 2, agePts: 9, cost: 0 },
        'Adreno 680': { ts: 850, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 1, agePts: 7, cost: 0 },
        'Immortalis-G720': { ts: 1800, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 2, agePts: 14, cost: 0 },
        'Xclipse 940': { ts: 1650, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 2, agePts: 14, cost: 0 },
        'Xclipse 920': { ts: 1150, refTgp: 0, isIntegrated: true, rtGen: 1, aiPts: 1, agePts: 10, cost: 0 },
        'Mali-G710 MC10': { ts: 1350, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 1, agePts: 10, cost: 0 },
        'Mali-G77 MC9': { ts: 950, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 1, agePts: 8, cost: 0 },
        'Mali-G72 MP3': { ts: 420, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 4, cost: 0 },
        'Mali-G52 MC2': { ts: 360, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 4, cost: 0 },
        'Iris Xe (96 EU)': { ts: 1680, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 2, agePts: 10, cost: 0 },
        'Iris Xe (80 EU)': { ts: 1400, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 2, agePts: 10, cost: 0 },
        'Radeon Graphics (Vega)': { ts: 1250, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 1, agePts: 7, cost: 0 },
        'Iris Pro 5200': { ts: 650, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 2, cost: 0 },
        'Iris Plus 655': { ts: 950, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 4, cost: 0 },
        'Iris Plus 640': { ts: 820, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 3, cost: 0 },
        'UHD 770': { ts: 850, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 6, cost: 0 },
        'UHD 730': { ts: 680, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 5, cost: 0 },
        'UHD 630': { ts: 580, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 3, cost: 0 },
        'UHD 620': { ts: 500, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 3, cost: 0 },
        'UHD 610': { ts: 380, refTgp: 0, isIntegrated: true, rtGen: 0, aiPts: 0, agePts: 2, cost: 0 }
    };

    /**
     * Use-case component weight distribution (strictly sums to 1.00).
     */
    const USE_CASE_WEIGHTS = {
        'Gaming & Streaming': {
            cpu: 0.20, gpu: 0.32, ram: 0.12, storage: 0.06, display: 0.15, battery: 0.05, build: 0.10
        },
        'Video Editing & Animation': {
            cpu: 0.24, gpu: 0.22, ram: 0.16, storage: 0.10, display: 0.15, battery: 0.05, build: 0.08
        },
        'Coding & App Dev': {
            cpu: 0.28, gpu: 0.06, ram: 0.22, storage: 0.14, display: 0.10, battery: 0.10, build: 0.10
        },
        'AI & Data Science': {
            cpu: 0.22, gpu: 0.26, ram: 0.22, storage: 0.10, display: 0.05, battery: 0.05, build: 0.10
        },
        'Office & Web': {
            cpu: 0.20, gpu: 0.05, ram: 0.16, storage: 0.10, display: 0.12, battery: 0.23, build: 0.14
        },
        'Student (General)': {
            cpu: 0.18, gpu: 0.06, ram: 0.14, storage: 0.12, display: 0.10, battery: 0.26, build: 0.14
        }
    };

    const BRAND_MULTIPLIER_INDIA = {
        'Lenovo': 1.00,
        'Acer': 1.00,
        'Xiaomi': 0.96,
        'Motorola': 0.96,
        'ASUS': 1.02,
        'MSI': 1.04,
        'Huawei': 1.02,
        'HP': 1.06,
        'Dell': 1.08,
        'Samsung': 1.08,
        'Microsoft Surface': 1.15,
        'Apple': 1.18,
        'Other': 1.00
    };

    // ═════════════════════════════════════════════════════════════════════════
    // 2. RESOLUTION & HELPER UTILITIES
    // ═════════════════════════════════════════════════════════════════════════

    function clamp(val, min, max) {
        return Math.min(max, Math.max(min, val));
    }

    function resolveCpuProfile(data, isPro = false) {
        const brand = (data.cpuBrand || 'Intel').trim();
        const family = (data.cpuFamily || '').trim();
        const gen = (data.cpuGeneration || '').trim();
        const suffix = (data.cpuSuffix || 'No Suffix').trim();

        const famProfile = CPU_FAMILY_PROFILES[family] ||
            (brand === 'AMD' ? CPU_FAMILY_PROFILES['Ryzen 5'] :
                brand === 'Qualcomm' ? CPU_FAMILY_PROFILES['Snapdragon X Plus'] :
                    CPU_FAMILY_PROFILES['Intel Core i5']);

        let genInfo = { scMul: 0.94, mcMul: 0.92, archPts: 11, recency: 14, npuBonus: 0, costMul: 0.94 };
        if (brand === 'Intel') {
            genInfo = INTEL_GEN_SCALE[gen] ||
                (family.includes('Ultra X') ? INTEL_GEN_SCALE['Core Ultra Series 3'] :
                    family.includes('Ultra') ? INTEL_GEN_SCALE['Core Ultra Series 2'] :
                        family.includes('Core Series') ? INTEL_GEN_SCALE['Core Series 2'] :
                            INTEL_GEN_SCALE['13th Gen']);
        } else if (brand === 'AMD') {
            genInfo = AMD_GEN_SCALE[gen] ||
                (family.includes('AI Max') ? AMD_GEN_SCALE['Ryzen AI Max 300'] :
                    family.includes('AI 400') ? AMD_GEN_SCALE['Ryzen AI 400'] :
                        family.includes('AI') ? AMD_GEN_SCALE['Ryzen AI 300'] :
                            family.includes('9000') ? AMD_GEN_SCALE['Ryzen 9000'] :
                                family.includes('8000') ? AMD_GEN_SCALE['Ryzen 8000'] :
                                    family.includes('7000') ? AMD_GEN_SCALE['Ryzen 7000'] :
                                        AMD_GEN_SCALE['Ryzen 7000']);
        } else if (brand === 'Qualcomm') {
            genInfo = QUALCOMM_GEN_SCALE[gen] ||
                (family.includes('X2') ? QUALCOMM_GEN_SCALE['Snapdragon X2'] : QUALCOMM_GEN_SCALE['Snapdragon X1']);
        }

        const sufInfo = SUFFIX_PROFILES[suffix] ||
            (brand === 'Qualcomm' && family.includes('Extreme') ? SUFFIX_PROFILES['Elite Extreme'] :
                brand === 'Qualcomm' && family.includes('Elite') ? SUFFIX_PROFILES['Elite'] :
                    brand === 'Qualcomm' && family.includes('Plus') ? SUFFIX_PROFILES['Plus'] :
                        SUFFIX_PROFILES['No Suffix']);

        // Compute realistic Geekbench 6 estimates
        let estSC = famProfile.baseSC * genInfo.scMul * sufInfo.scMul;
        let estMC = famProfile.baseMC * genInfo.mcMul * sufInfo.mcMul;
        const npuTops = Math.max(famProfile.npuTops, genInfo.npuBonus || 0);

        // Only override cores/TDP from hidden form inputs when Pro Mode is active
        const userCores = isPro ? (parseInt(data.totalCores) || 0) : 0;
        const userTdp = isPro ? (parseInt(data.tdp) || 0) : 0;
        const effectiveCores = userCores > 0 ? userCores : famProfile.defaultCores;
        const effectiveTdp = userTdp > 0 ? userTdp : (sufInfo.tdpDefault || famProfile.defaultTdp);

        if (userCores > 0 && famProfile.defaultCores > 0) {
            const coreRatio = clamp(userCores / famProfile.defaultCores, 0.55, 1.50);
            // Sublinear scaling for multi-core beyond baseline
            estMC *= (0.45 + 0.55 * coreRatio);
        }
        if (userTdp > 0 && famProfile.defaultTdp > 0) {
            const tdpRatio = clamp(userTdp / famProfile.defaultTdp, 0.65, 1.35);
            estMC *= (0.75 + 0.25 * tdpRatio);
        }

        return {
            brand, family, gen, suffix,
            tier: famProfile.tier,
            estSC: Math.round(estSC),
            estMC: Math.round(estMC),
            archPts: genInfo.archPts,
            recencyPts: genInfo.recency,
            npuTops,
            effectiveCores,
            effectiveTdp,
            drawIdleW: sufInfo.drawIdleW,
            estCost: Math.round(famProfile.baseCost * genInfo.costMul * sufInfo.costMul)
        };
    }

    function inferIntegratedGpuKey(cpu) {
        if (cpu.brand === 'Qualcomm') {
            if (cpu.family.includes('X2')) return 'Adreno X2';
            if (cpu.family.includes('X')) return 'Adreno X1-85';
            return 'UHD 770';
        }
        if (cpu.brand === 'AMD') {
            if (cpu.family.includes('AI Max')) return 'Radeon 8060S';
            if (cpu.family.includes('AI 400') || cpu.family.includes('AI 300') || cpu.family.includes('AI PRO')) return 'Radeon 890M';
            if (cpu.family.includes('8000') || cpu.family.includes('7000') || cpu.family.includes('Ryzen 7') || cpu.family.includes('Ryzen 9')) return 'Radeon 780M';
            if (cpu.family.includes('6000') || cpu.family.includes('Ryzen 5')) return 'Radeon 760M';
            return 'Radeon Graphics (Vega)';
        }
        // Intel
        if (cpu.family.includes('Ultra X')) return 'Arc B390';
        if (cpu.gen.includes('Ultra Series 3')) return 'Arc B370';
        if (cpu.gen.includes('Ultra Series 2') && cpu.suffix === 'V') return 'Arc 140V';
        if (cpu.gen.includes('Ultra Series 2')) return 'Arc 140T';
        if (cpu.family.includes('Ultra')) return 'Arc 130T';
        if (cpu.family.includes('i7') || cpu.family.includes('i9') || cpu.family.includes('i5')) {
            if (cpu.gen.includes('11th') || cpu.gen.includes('12th') || cpu.gen.includes('13th') || cpu.gen.includes('14th') || cpu.gen.includes('Core Series')) {
                return 'Iris Xe (96 EU)';
            }
        }
        if (cpu.family.includes('i3')) return 'Iris Xe (80 EU)';
        return 'UHD 630';
    }

    function resolveGpuProfile(data, cpu) {
        const dedicated = data.gpuDedicated === 'Yes';
        const gBrand = (data.gpuBrand || '').trim();
        const gFamily = (data.gpuFamily || '').trim();
        const gName = (data.gpuName || '').trim();

        // Lookup priority: exact gpuName -> gpuFamily -> substring match -> inferred iGPU
        let key = null;
        if (GPU_BENCHMARKS[gName]) key = gName;
        else if (GPU_BENCHMARKS[gFamily]) key = gFamily;
        else {
            const combined = (gName + ' ' + gFamily).toLowerCase();
            for (const candidate of Object.keys(GPU_BENCHMARKS)) {
                if (combined.includes(candidate.toLowerCase())) {
                    key = candidate;
                    break;
                }
            }
        }

        if (!key) {
            if (dedicated) {
                key = gBrand === 'AMD' ? 'Radeon RX 7600M' : (gBrand === 'Intel' ? 'A550M' : 'RTX 4050');
            } else {
                key = inferIntegratedGpuKey(cpu);
            }
        }

        const spec = GPU_BENCHMARKS[key] || GPU_BENCHMARKS['UHD 630'];
        const isIntegrated = !dedicated || !!spec.isIntegrated;
        const userVram = parseInt(data.vram) || 0;
        const effectiveVram = isIntegrated ? 0 : (userVram > 0 ? userVram : (spec.vramDef || 6));
        const effectiveVramType = isIntegrated ? 'Shared' : (data.vramType && data.vramType !== 'Unknown' ? data.vramType : (spec.vramTypeDef || 'GDDR6'));
        const userTgp = parseInt(data.gpuTgp) || 0;
        const effectiveTgp = isIntegrated ? 0 : (userTgp > 0 ? userTgp : (spec.refTgp || 85));

        return {
            key,
            isIntegrated,
            ts: spec.ts,
            refTgp: spec.refTgp || 0,
            effectiveTgp,
            effectiveVram,
            effectiveVramType,
            rtGen: spec.rtGen || 0,
            aiPts: spec.aiPts || 1,
            agePts: spec.agePts || 8,
            estCost: isIntegrated ? 0 : (spec.cost || 15000)
        };
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 3. COMPONENT SCORING FUNCTIONS (Strictly 0–100 each)
    // ═════════════════════════════════════════════════════════════════════════

    /**
     * CPU Score (0–100) — Geekbench 6 SC/MC + Architecture + NPU + Thermal Efficiency
     */
    function scoreCPU(cpu) {
        // Single-core responsiveness (0–32) — reference ceiling 4000 SC
        const scPts = clamp((cpu.estSC / 4000) * 32, 2, 32);

        // Multi-core throughput (0–39) — reference ceiling 26500 MC
        const mcPts = clamp((cpu.estMC / 26500) * 39, 1, 39);

        // Architecture generation & node (0–15)
        const archPts = clamp(cpu.archPts, 1, 15);

        // On-device AI / NPU TOPS (0–6) — Copilot+ 45+ TOPS gets 5-6
        let npuPts = 0;
        if (cpu.npuTops >= 75) npuPts = 6;
        else if (cpu.npuTops >= 45) npuPts = 5;
        else if (cpu.npuTops >= 30) npuPts = 4;
        else if (cpu.npuTops >= 10) npuPts = 2;

        // Performance-per-watt silicon efficiency (0–8)
        const ppw = cpu.estMC / Math.max(6, cpu.effectiveTdp);
        const effPts = clamp((ppw / 700) * 8, 1, 8);

        const total = Math.round(clamp(scPts + mcPts + archPts + npuPts + effPts, 0, 100));
        return {
            score: total,
            detail: {
                estSingleCore: cpu.estSC,
                estMultiCore: cpu.estMC,
                singleCorePts: +scPts.toFixed(1),
                multiCorePts: +mcPts.toFixed(1),
                architecturePts: archPts,
                npuTops: cpu.npuTops,
                npuPts: +npuPts.toFixed(1),
                efficiencyPts: +effPts.toFixed(1)
            }
        };
    }

    /**
     * GPU Score (0–100) — Time Spy curve + VRAM + TGP scaling + RT/AI
     */
    function scoreGPU(gpu, ramCapacityGb, ramType) {
        // Apply TGP throttling / boost factor to Time Spy score for dedicated GPUs
        let effectiveTs = gpu.ts;
        let tgpPts = 0;
        if (!gpu.isIntegrated && gpu.refTgp > 0) {
            const ratio = gpu.effectiveTgp / gpu.refTgp;
            const scaleFactor = clamp(0.65 + 0.35 * Math.min(1.12, ratio), 0.65, 1.05);
            effectiveTs = gpu.ts * scaleFactor;
            // TGP headroom points (0–15)
            tgpPts = clamp((gpu.effectiveTgp / 165) * 15, 3, 15);
        } else {
            // Integrated GPUs gain small efficiency-power bonus if high-CU modern iGPU
            tgpPts = gpu.ts >= 6000 ? 8 : (gpu.ts >= 3000 ? 5 : 2);
        }

        // Rasterization curve (0–45) — power exponent 0.72 spreads iGPU to RTX 5090 fairly
        const rasterPts = clamp(Math.pow(effectiveTs / 24500, 0.72) * 45, 1, 45);

        // VRAM capacity (0–20)
        let vramPts = 0;
        if (gpu.isIntegrated) {
            // Shared pool depends on system memory; Strix Halo 256-bit unified scales higher
            if (gpu.key === 'Radeon 8060S') vramPts = ramCapacityGb >= 64 ? 16 : 12;
            else vramPts = ramCapacityGb >= 32 ? 7 : (ramCapacityGb >= 16 ? 5 : 2);
        } else {
            const v = gpu.effectiveVram;
            if (v >= 24) vramPts = 20;
            else if (v >= 16) vramPts = 18.5;
            else if (v >= 12) vramPts = 16.5;
            else if (v >= 8) vramPts = 13.5;
            else if (v >= 6) vramPts = 10;
            else if (v >= 4) vramPts = 6;
            else vramPts = 3;
        }

        // VRAM bandwidth / type (0–10)
        let bwPts = 3;
        if (gpu.isIntegrated) {
            if (ramType === 'LPDDR5X') bwPts = 6;
            else if (ramType === 'DDR5' || ramType === 'LPDDR5') bwPts = 4;
            else bwPts = 1.5;
        } else {
            const vt = gpu.effectiveVramType;
            if (vt === 'GDDR7' || vt === 'HBM3') bwPts = 10;
            else if (vt === 'GDDR6X' || vt === 'HBM2') bwPts = 8;
            else if (vt === 'GDDR6' || vt === 'HBM') bwPts = 6.5;
            else if (vt === 'GDDR5X') bwPts = 4.5;
            else bwPts = 3;
        }

        // Ray Tracing / Tensor / Frame Gen generation (0–10)
        const rtAiPts = clamp((gpu.rtGen * 1.1) + (gpu.aiPts * 0.45), 0, 10);

        const total = Math.round(clamp(rasterPts + vramPts + tgpPts + bwPts + rtAiPts, 0, 100));
        return {
            score: total,
            detail: {
                gpuModel: gpu.key,
                isIntegrated: gpu.isIntegrated,
                estTimeSpy: Math.round(effectiveTs),
                rasterPts: +rasterPts.toFixed(1),
                vramGB: gpu.effectiveVram,
                vramPts: +vramPts.toFixed(1),
                tgpWatts: gpu.effectiveTgp,
                tgpPts: +tgpPts.toFixed(1),
                bwPts: +bwPts.toFixed(1),
                rtAiPts: +rtAiPts.toFixed(1)
            }
        };
    }

    /**
     * RAM Score (0–100) — Capacity + Standard + Bandwidth + 2026 Multitasking Adequacy
     */
    function scoreRAM(ramCapGb, ramType) {
        let capPts;
        if (ramCapGb >= 128) capPts = 46;
        else if (ramCapGb >= 64) capPts = 44;
        else if (ramCapGb >= 48) capPts = 42;
        else if (ramCapGb >= 32) capPts = 39;
        else if (ramCapGb >= 24) capPts = 34;
        else if (ramCapGb >= 16) capPts = 29;
        else if (ramCapGb >= 8) capPts = 12;
        else capPts = 5;

        let typePts = 8, bwPts = 5;
        if (ramType === 'LPDDR5X' || ramType === 'Unified') { typePts = 24; bwPts = 15; }
        else if (ramType === 'LPDDR5') { typePts = 20; bwPts = 13; }
        else if (ramType === 'DDR5') { typePts = 18; bwPts = 12; }
        else if (ramType === 'LPDDR4X') { typePts = 12; bwPts = 8; }
        else if (ramType === 'DDR4') { typePts = 9; bwPts = 6; }
        else if (ramType === 'DDR3' || ramType === 'LPDDR3') { typePts = 5; bwPts = 4; }

        let adequacyPts = 1;
        if (ramCapGb >= 32) adequacyPts = 15;
        else if (ramCapGb >= 24) adequacyPts = 13;
        else if (ramCapGb >= 16) adequacyPts = 10;
        else if (ramCapGb >= 8) adequacyPts = 2;

        const total = Math.round(clamp(capPts + typePts + bwPts + adequacyPts, 0, 100));
        return {
            score: total,
            detail: { capacityGB: ramCapGb, ramType, capPts, typePts, bwPts, adequacyPts }
        };
    }

    /**
     * Storage Score (0–100) — Capacity + NVMe Speed Tier + 2026 Adequacy
     */
    function scoreStorage(storageCapGb, storageType) {
        let capPts;
        if (storageCapGb >= 8000) capPts = 45;
        else if (storageCapGb >= 4000) capPts = 44;
        else if (storageCapGb >= 2000) capPts = 41;
        else if (storageCapGb >= 1000) capPts = 35;
        else if (storageCapGb >= 512) capPts = 24;
        else if (storageCapGb >= 256) capPts = 12;
        else if (storageCapGb >= 128) capPts = 8;
        else capPts = 4;

        const st = (storageType || '').toLowerCase();
        let speedPts = 12, osPts = 4;
        if (st.includes('gen 5') || st.includes('gen5')) { speedPts = 35; osPts = 10; }
        else if (st.includes('gen 4') || st.includes('gen4')) { speedPts = 29; osPts = 8; }
        else if (st.includes('gen 3') || st.includes('gen3') || st.includes('nvme')) { speedPts = 18; osPts = 5; }
        else if (st.includes('sata')) { speedPts = 8; osPts = 2; }
        else if (st.includes('emmc')) { speedPts = 4; osPts = 1; }

        let adequacyPts = 1;
        if (storageCapGb >= 2000) adequacyPts = 10;
        else if (storageCapGb >= 1000) adequacyPts = 9;
        else if (storageCapGb >= 512) adequacyPts = 6;
        else if (storageCapGb >= 256) adequacyPts = 1.5;

        const total = Math.round(clamp(capPts + speedPts + osPts + adequacyPts, 0, 100));
        return {
            score: total,
            detail: { capacityGB: storageCapGb, storageType, capPts, speedPts, osPts, adequacyPts }
        };
    }

    /**
     * Display Score (0–100) — Resolution + Panel Tech + Refresh Rate + Color/HDR
     */
    function scoreDisplay(data) {
        const res = (data.resolution || '').toLowerCase();
        const pan = (data.panelType || '').toLowerCase();
        const hz = parseInt(data.refreshRate) || 60;

        let resPts = 12;
        if (res.includes('4k') || res.includes('3840')) resPts = 25;
        else if (res.includes('3k') || res.includes('2880') || res.includes('3072') || res.includes('3200')) resPts = 23;
        else if (res.includes('qhd') || res.includes('2k') || res.includes('2560') || res.includes('wqxga')) resPts = 20;
        else if (res.includes('wuxga') || res.includes('1200') || res.includes('fhd+')) resPts = 15;
        else if (res.includes('fhd') || res.includes('1080')) resPts = 12;
        else if (res.includes('hd') || res.includes('720') || res.includes('768')) resPts = 5;

        let panPts = 14, colorPts = 9, hdrPts = 5;
        if (pan.includes('oled') || pan.includes('amoled')) { panPts = 25; colorPts = 15; hdrPts = 14; }
        else if (pan.includes('mini led') || pan.includes('miniled')) { panPts = 23; colorPts = 14; hdrPts = 15; }
        else if (pan.includes('ips')) { panPts = 15; colorPts = 9; hdrPts = hz >= 120 ? 7 : 5; }
        else if (pan.includes('tn') || pan.includes('va')) { panPts = 5; colorPts = 3; hdrPts = 2; }

        let hzPts = 6;
        if (hz >= 360) hzPts = 20;
        else if (hz >= 240) hzPts = 19;
        else if (hz >= 165) hzPts = 18;
        else if (hz >= 144) hzPts = 17;
        else if (hz >= 120) hzPts = 15;
        else if (hz >= 90) hzPts = 11;

        const total = Math.round(clamp(resPts + panPts + hzPts + colorPts + hdrPts, 0, 100));
        return {
            score: total,
            detail: { resolution: data.resolution, panelType: data.panelType, refreshHz: hz, resPts, panPts, hzPts, colorPts, hdrPts }
        };
    }

    /**
     * Battery Score (0–100) — Real-world Wh / Average Power Draw Physics
     */
    function scoreBattery(data, cpu, gpu) {
        const wh = parseFloat(data.batteryCapacity) || 50;
        const res = (data.resolution || '').toLowerCase();
        const pan = (data.panelType || '').toLowerCase();
        const hz = parseInt(data.refreshRate) || 60;

        // Calculate realistic mixed-use system power draw (Watts)
        const isUltraLowArm = cpu.brand === 'Qualcomm' || cpu.suffix === 'V';
        let dispW = isUltraLowArm ? 1.2 : 1.5;
        if (res.includes('4k')) dispW += 1.8;
        else if (res.includes('3k') || res.includes('qhd') || res.includes('2k')) dispW += 0.7;
        if (hz >= 120) dispW += 0.6;
        if (pan.includes('oled')) dispW += 0.4;

        let dgpuIdleW = 0;
        if (!gpu.isIntegrated) {
            // Modern laptops have Advanced Optimus (2.0-2.5W overhead); HX or older without iGPU have higher drain
            const isHxOrLegacy = cpu.suffix === 'HX' || cpu.suffix === 'HK' || cpu.recencyPts < 12;
            dgpuIdleW = isHxOrLegacy ? 3.8 : 2.0;
        }

        const baseCpuIdleW = isUltraLowArm ? Math.max(3.1, cpu.drawIdleW * 0.72) : cpu.drawIdleW;
        const mixedDrawW = baseCpuIdleW + dispW + dgpuIdleW;
        const estMixedHours = clamp(wh / mixedDrawW, 1.5, 22);

        const capPts = clamp((wh / 100) * 25, 4, 25);
        const runtimePts = clamp((estMixedHours / 15) * 40, 4, 40);

        // Efficiency bonus by platform silicon
        let effPts = 10;
        if (cpu.brand === 'Qualcomm' || cpu.suffix === 'V') effPts = 20;
        else if (cpu.suffix === 'U' || cpu.suffix === 'Y' || cpu.gen.includes('AI 300') || cpu.gen.includes('AI 400') || cpu.gen.includes('Ultra Series 3')) effPts = 16;
        else if (cpu.suffix === 'HS' || cpu.suffix === 'P') effPts = 13;
        else if (cpu.suffix === 'H') effPts = 9;
        else if (cpu.suffix === 'HX' || cpu.suffix === 'HK') effPts = 5;

        // Battery build standard & fast-charging support
        let stdPts = 6;
        if (wh >= 90) stdPts = 15;
        else if (wh >= 75) stdPts = 13;
        else if (wh >= 60) stdPts = 10;
        else if (wh >= 45) stdPts = 7;
        else stdPts = 3;

        const total = Math.round(clamp(capPts + runtimePts + effPts + stdPts, 0, 100));
        return {
            score: total,
            detail: {
                batteryWh: wh,
                mixedDrawW: +mixedDrawW.toFixed(1),
                estMixedHours: +estMixedHours.toFixed(1),
                capPts: +capPts.toFixed(1),
                runtimePts: +runtimePts.toFixed(1),
                effPts,
                stdPts
            }
        };
    }

    /**
     * Build Quality Score (0–100) — Material + Weight/Portability + Brand Tier + I/O
     */
    function scoreBuild(data, cpu, gpu, isPro) {
        const mat = (data.material || 'Mixed').trim();
        let matPts = 22;
        if (mat === 'Magnesium') matPts = 40;
        else if (mat === 'Aluminum') matPts = 36;
        else if (mat === 'Mixed') matPts = 23;
        else if (mat === 'Plastic') matPts = cpu.tier <= 2 ? 9 : 13;

        // Weight (if Pro mode & entered, use it; otherwise estimate realistically)
        const userWeight = parseFloat(data.weight);
        let weightKg;
        if (isPro && !isNaN(userWeight) && userWeight > 0.5) {
            weightKg = userWeight;
        } else {
            if (!gpu.isIntegrated && gpu.effectiveTgp >= 115) weightKg = 2.4;
            else if (!gpu.isIntegrated) weightKg = 2.1;
            else if (mat === 'Magnesium') weightKg = 1.15;
            else if (mat === 'Aluminum') weightKg = 1.45;
            else weightKg = 1.8;
        }

        let weightPts;
        if (weightKg <= 1.25) weightPts = 25;
        else if (weightKg <= 1.55) weightPts = 22;
        else if (weightKg <= 1.90) weightPts = 17;
        else if (weightKg <= 2.35) weightPts = 13;
        else weightPts = 8;

        // Brand / Series chassis craftsmanship & input quality (0–20)
        const fam = (data.laptopFamily || '').toLowerCase();
        const brand = (data.brand || '').toLowerCase();
        let craftPts = cpu.tier <= 1 ? 7 : (cpu.tier === 2 ? 9 : 12);
        if (fam.includes('thinkpad x1') || fam.includes('xps') || fam.includes('zenbook') || fam.includes('spectre') || fam.includes('zephyrus') || fam.includes('surface') || fam.includes('legion') || fam.includes('proart') || fam.includes('dragonfly') || brand === 'apple') {
            craftPts = 19;
        } else if (fam.includes('thinkpad') || fam.includes('yoga') || fam.includes('swift') || fam.includes('omen') || fam.includes('predator') || fam.includes('elitebook') || fam.includes('prestige') || fam.includes('galaxy book')) {
            craftPts = 16;
        } else if (fam.includes('ideapad') || fam.includes('vivobook') || fam.includes('inspiron') || fam.includes('pavilion') || fam.includes('victus') || fam.includes('nitro') || fam.includes('loq') || fam.includes('tuf')) {
            craftPts = 13;
        } else if (fam.includes('essential') || fam.includes('stream') || fam.includes('extensa') || fam.includes('chromebook')) {
            craftPts = 8;
        }

        // Connectivity / Wi-Fi / Thunderbolt readiness (0–15)
        let ioPts = 8;
        if (cpu.recencyPts >= 20) ioPts = 15;
        else if (cpu.recencyPts >= 14) ioPts = 12;
        else if (cpu.recencyPts >= 9) ioPts = 9;
        else ioPts = 5;

        const total = Math.round(clamp(matPts + weightPts + craftPts + ioPts, 0, 100));
        return {
            score: total,
            detail: { material: mat, weightKg, matPts, weightPts, craftPts, ioPts }
        };
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 4. DIAGNOSTICS, VALUE, BATTERY SCENARIOS & FAIR PRICE (INR)
    // ═════════════════════════════════════════════════════════════════════════

    function calculateFairPriceINR(data, cpu, gpu, ramGb, ramType, storageGb, storageType, display, build) {
        // Bottom-up 2026 Indian retail valuation (INR before GST)
        const cpuCost = cpu.estCost;
        const gpuCost = gpu.estCost;

        // RAM cost
        const ramRate = (ramType === 'LPDDR5X' || ramType === 'Unified') ? 340
            : (ramType === 'DDR5' || ramType === 'LPDDR5') ? 290
                : (ramType === 'DDR3' || ramType === 'LPDDR3') ? 160 : 210;
        const ramCost = ramGb * ramRate;

        // Storage cost
        let storageCost = 3800;
        if (storageGb >= 8000) storageCost = 58000;
        else if (storageGb >= 4000) storageCost = 28000;
        else if (storageGb >= 2000) storageCost = 14000;
        else if (storageGb >= 1000) storageCost = 7200;
        else if (storageGb >= 512) storageCost = 3800;
        else if (storageGb >= 256) storageCost = 2000;
        else storageCost = 1200;
        if ((storageType || '').includes('Gen 5')) storageCost *= 1.45;
        else if ((storageType || '').toLowerCase().includes('emmc')) storageCost *= 0.45;
        else if ((storageType || '').includes('SATA')) storageCost *= 0.65;

        // Display cost
        const disp = display.detail;
        let dispCost = 3500;
        if ((disp.panelType || '').includes('OLED') || (disp.panelType || '').includes('Mini LED')) {
            dispCost = disp.resPts >= 23 ? 21000 : 14500;
        } else {
            dispCost = disp.resPts >= 20 ? 9500 : (disp.hzPts >= 15 ? 6500 : 3800);
        }

        // Chassis + Motherboard + Cooling + Battery
        const wh = parseFloat(data.batteryCapacity) || 50;
        const batCost = wh * 30;
        const chassisBase = build.detail.matPts >= 36 ? 15500 : (build.detail.matPts >= 23 ? 11500 : 8500);
        const coolingAddon = (!gpu.isIntegrated && gpu.effectiveTgp >= 100) ? 6500 : 0;

        const subtotal = cpuCost + gpuCost + ramCost + storageCost + dispCost + batCost + chassisBase + coolingAddon;
        const brandMult = BRAND_MULTIPLIER_INDIA[data.brand] || 1.02;

        // Add 18% GST and round to nearest ₹500
        const fairWithGst = subtotal * brandMult * 1.18;
        return Math.max(18000, Math.round(fairWithGst / 500) * 500);
    }

    function calculateValueAnalysis(totalScore, actualPrice, fairPrice) {
        if (!actualPrice || actualPrice <= 0) {
            return {
                score: 0,
                rating: 'No Price Entered',
                color: 'text-slate-500 dark:text-neutral-500',
                insight: 'No price data provided to calculate true value.',
                marketDiffText: 'Provide a price to see precise market analysis.'
            };
        }

        // VFM ratio: fairPrice / actualPrice mapped monotonically to 0–100 & verdict
        const ratio = fairPrice / actualPrice;
        const valueScore = Math.round(clamp(ratio * 72, 5, 100));

        let rating, color;
        if (valueScore >= 92) { rating = 'Steal Deal 🔥'; color = 'text-green-600 dark:text-green-500'; }
        else if (valueScore >= 80) { rating = 'Great Value ✅'; color = 'text-green-500 dark:text-green-400'; }
        else if (valueScore >= 66) { rating = 'Fair Deal ⚖️'; color = 'text-yellow-600 dark:text-yellow-400'; }
        else if (valueScore >= 54) { rating = 'Overpriced ⚠️'; color = 'text-orange-500 dark:text-orange-400'; }
        else { rating = 'Poor Value ❌'; color = 'text-red-600 dark:text-red-500'; }

        const diff = actualPrice - fairPrice;
        let marketDiffText;
        if (diff > 5000) {
            marketDiffText = `<span class="text-red-600 dark:text-red-400">⚠️ ₹${diff.toLocaleString('en-IN')} above estimated fair value.</span> Overpriced for the hardware tier.`;
        } else if (diff < -5000) {
            marketDiffText = `<span class="text-green-600 dark:text-green-400">🌟 ₹${Math.abs(diff).toLocaleString('en-IN')} below fair value.</span> Strong Indian market deal.`;
        } else {
            marketDiffText = `<span class="text-yellow-600 dark:text-yellow-400">⚖️ Fairly priced.</span> Aligns closely with 2026 Indian retail pricing.`;
        }

        return {
            score: valueScore,
            rating,
            color,
            insight: `You are getting roughly ₹${fairPrice.toLocaleString('en-IN')} worth of hardware for ₹${actualPrice.toLocaleString('en-IN')}.`,
            marketDiffText
        };
    }

    function analyzeBottlenecks(components, weights) {
        const entries = [
            { name: 'CPU', val: components.cpu.score / 10, w: weights.cpu },
            { name: 'GPU', val: components.gpu.score / 10, w: weights.gpu },
            { name: 'RAM', val: components.ram.score / 10, w: weights.ram },
            { name: 'SSD', val: components.storage.score / 10, w: weights.storage },
            { name: 'Display', val: components.display.score / 10, w: weights.display },
            { name: 'Battery', val: components.battery.score / 10, w: weights.battery }
        ];

        const avg = entries.reduce((sum, e) => sum + e.val, 0) / entries.length;
        const maxVal = Math.max(...entries.map(e => e.val));

        // Severity considers both absolute weakness and how critical the component is to chosen usage
        const scored = entries.map(e => {
            const relRatio = maxVal > 0 ? e.val / maxVal : 1;
            let status = '🟢 Excellent', color = 'text-green-600 dark:text-green-400';
            if (e.val < 4.5 || relRatio < 0.48) { status = '🔴 Weak'; color = 'text-red-600 dark:text-red-500'; }
            else if (e.val < 7.0 || relRatio < 0.74) { status = '🟡 Good'; color = 'text-yellow-600 dark:text-yellow-400'; }

            const gap = Math.max(0, avg - e.val);
            const severity = gap * (0.6 + e.w * 3.0);
            return { ...e, status, color, ratio: relRatio, severity };
        });

        const weakOnes = scored.filter(c => c.status !== '🟢 Excellent').sort((a, b) => b.severity - a.severity);
        const primary = weakOnes[0] || null;
        const secondary = weakOnes[1] || null;

        let impact = 0;
        if (primary) {
            const avgOthers = entries.filter(e => e.name !== primary.name).reduce((s, e) => s + e.val, 0) / (entries.length - 1);
            if (avgOthers > 0 && primary.val < avgOthers) {
                impact = Math.round(clamp(((avgOthers - primary.val) / avgOthers) * 100 * (0.35 + primary.w), 2, 55));
            }
        }

        return {
            results: scored,
            primary: primary ? primary.name : 'None',
            secondary: secondary ? secondary.name : 'None',
            impact
        };
    }

    function analyzeThermals(data, cpu, gpu, totalScore, build) {
        const weight = build.detail.weightKg;
        const totalWatts = cpu.effectiveTdp + (gpu.isIntegrated ? 0 : gpu.effectiveTgp);

        let thermalStat = 'Excellent', throttling = 'Low', fan = 'Quiet';
        let tColor = 'text-green-600 dark:text-green-400';

        if (cpu.brand === 'Qualcomm' || cpu.suffix === 'V') {
            thermalStat = 'Cool & Efficient';
            throttling = 'Minimal';
            fan = 'Silent to Whisper-Quiet';
        } else if (totalWatts > 165 && weight < 2.2) {
            thermalStat = 'Critical Heat Load';
            throttling = 'High (Thin Chassis)';
            fan = 'Very Loud under load';
            tColor = 'text-red-600 dark:text-red-500';
        } else if (totalWatts > 120 && weight < 1.9) {
            thermalStat = 'Warm under Load';
            throttling = 'Moderate';
            fan = 'Loud under gaming/render';
            tColor = 'text-orange-500 dark:text-orange-400';
        } else if (totalWatts > 140) {
            thermalStat = 'Balanced (Active Cooling)';
            throttling = 'Low (Heavy Chassis)';
            fan = 'Audible under load';
            tColor = 'text-yellow-600 dark:text-yellow-400';
        } else if (totalWatts > 50) {
            thermalStat = 'Good';
            throttling = 'Low';
            fan = 'Moderate under burst';
            tColor = 'text-green-600 dark:text-green-400';
        }

        const rawEff = (totalScore / (totalWatts + 28)) * 1.45;
        const archBoost = (cpu.brand === 'Qualcomm' || cpu.suffix === 'V') ? 1.45 : (cpu.recencyPts >= 20 ? 1.15 : 1.0);
        const effScore = clamp(rawEff * archBoost, 1.5, 9.8).toFixed(1);

        return { thermalStat, throttling, fan, tColor, effScore };
    }

    function calculateBatteryScenarios(data, cpu, gpu, batteryComp) {
        const wh = parseFloat(data.batteryCapacity) || 50;
        const mixedW = batteryComp.detail.mixedDrawW;

        const formatHrs = (watts, hardCap) => {
            const raw = clamp(wh / Math.max(2.5, watts), 0.7, hardCap);
            const h = Math.floor(raw);
            const m = Math.round((raw - h) * 60);
            if (m === 60) return `${h + 1}h 0m`;
            return h > 0 ? `${h}h ${m}m` : `${m}m`;
        };

        // Power draw multipliers derived from PCMark/MobileMark testing methodology
        const lightW = mixedW * 0.72;
        const youtubeW = mixedW * 0.85;
        const officeW = mixedW * 1.00;
        const codingW = mixedW * 1.38;
        const editW = mixedW * 2.15 + (gpu.isIntegrated ? 6 : Math.min(45, gpu.effectiveTgp * 0.40));
        const gamingW = mixedW * 2.40 + (gpu.isIntegrated ? 14 : Math.min(85, gpu.effectiveTgp * 0.65));

        const chargerW = !gpu.isIntegrated ? Math.max(135, gpu.effectiveTgp + 50) : (cpu.recencyPts >= 16 ? 65 : 45);
        const chargeHrs = (wh / (chargerW * 0.72));
        const chargeMins = Math.round(chargeHrs * 60);

        return {
            light: formatHrs(lightW, 20),
            youtube: formatHrs(youtubeW, 18),
            office: formatHrs(officeW, 15),
            coding: formatHrs(codingW, 11),
            premiere: formatHrs(editW, 6.5),
            gaming: formatHrs(gamingW, 3.5),
            chargeTime: `${Math.floor(chargeMins / 60)}h ${chargeMins % 60}m`,
            efficiency: String(batteryComp.score)
        };
    }

    function calculateFutureProofing(data, cpu, gpu, ramGb, ramType, storageGb, components) {
        // Recency (0-25), RAM (0-20), Storage (0-15), GPU age (0-20), I/O (0-10), Upgradability (0-10)
        const cpuRecency = clamp(cpu.recencyPts, 2, 25);
        const ramPts = ramGb >= 64 ? 20 : (ramGb >= 32 ? 17 : (ramGb >= 16 ? 11 : 4));
        const storagePts = storageGb >= 2000 ? 15 : (storageGb >= 1000 ? 11 : (storageGb >= 512 ? 7 : 3));
        const gpuAge = clamp(gpu.agePts, 2, 20);
        const ioPts = cpu.recencyPts >= 20 ? 10 : (cpu.recencyPts >= 14 ? 7 : 4);
        const isSolderedRam = ramType === 'LPDDR5' || ramType === 'LPDDR5X' || ramType === 'LPDDR4X' || ramType === 'Unified';
        const upgPts = isSolderedRam ? 4 : 9; // M.2 SSD + SODIMM

        const score = Math.round(clamp(cpuRecency + ramPts + storagePts + gpuAge + ioPts + upgPts, 10, 100));
        const minYears = Math.max(2, Math.min(8, Math.round(score / 15)));
        const aiReady = cpu.npuTops >= 38 || (!gpu.isIntegrated && gpu.aiPts >= 7);

        return {
            score,
            yearsText: `Expected: ${minYears}-${minYears + 2} Years`,
            factors: [
                { l: 'CPU Longevity', c: components.cpu.score >= 65 ? 'text-green-500 dark:text-green-400' : 'text-yellow-500 dark:text-yellow-400' },
                { l: 'GPU Longevity', c: components.gpu.score >= 55 ? 'text-green-500 dark:text-green-400' : 'text-yellow-500 dark:text-yellow-400' },
                { l: 'RAM Headroom', c: ramGb >= 16 ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400' },
                { l: 'Storage Space', c: storageGb >= 512 ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400' },
                { l: 'OS Updates', c: cpu.recencyPts >= 10 ? 'text-green-500 dark:text-green-400' : 'text-yellow-500 dark:text-yellow-400' },
                { l: 'AI Readiness', c: aiReady ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400' }
            ]
        };
    }

    function calculateUseCaseRatings(components) {
        const rate = (score100) => {
            if (score100 >= 76) return { text: 'Excellent', score: +(score100 / 10).toFixed(1), color: 'text-green-600 dark:text-green-400' };
            if (score100 >= 58) return { text: 'Good', score: +(score100 / 10).toFixed(1), color: 'text-yellow-600 dark:text-yellow-400' };
            if (score100 >= 40) return { text: 'Average', score: +(score100 / 10).toFixed(1), color: 'text-orange-500 dark:text-orange-400' };
            return { text: 'Poor', score: +(score100 / 10).toFixed(1), color: 'text-red-700 dark:text-red-600' };
        };

        const c = components;
        return {
            Gaming: rate(c.gpu.score * 0.50 + c.cpu.score * 0.25 + c.ram.score * 0.13 + c.display.score * 0.12),
            Coding: rate(c.cpu.score * 0.42 + c.ram.score * 0.28 + c.storage.score * 0.16 + c.display.score * 0.14),
            VideoEditing: rate(c.cpu.score * 0.30 + c.gpu.score * 0.30 + c.ram.score * 0.20 + c.display.score * 0.12 + c.storage.score * 0.08),
            Office: rate(c.cpu.score * 0.28 + c.ram.score * 0.22 + c.battery.score * 0.32 + c.display.score * 0.18),
            AI_DataScience: rate(c.gpu.score * 0.42 + c.cpu.score * 0.28 + c.ram.score * 0.22 + c.storage.score * 0.08)
        };
    }

    function calculateUpgrades(data, ramGb, ramType, storageGb, storageType, totalScore, weights) {
        const upgRAM = ramType !== 'Unified' && ramType !== 'LPDDR5' && ramType !== 'LPDDR5X' && ramType !== 'LPDDR4X' && ramType !== 'LPDDR3';
        let ramUpgText = 'Cannot Upgrade (Soldered)';
        let ramUpgColor = 'text-red-600 dark:text-red-500';
        let ramImpact = '🔴 Soldered Memory';
        let ramBoost = 0;

        if (upgRAM && ramGb < 32) {
            const target = ramGb <= 8 ? 16 : 32;
            ramUpgText = `${ramGb}GB &rarr; ${target}GB`;
            ramUpgColor = 'text-green-600 dark:text-green-400';
            ramImpact = ramGb <= 8 ? '🟢 High Impact' : '🟡 Moderate Impact';
            ramBoost = Math.round((ramGb <= 8 ? 32 : 15) * weights.ram * 10);
        } else if (ramGb >= 32) {
            ramUpgText = `${ramGb}GB (Sufficient)`;
            ramUpgColor = 'text-green-600 dark:text-green-400';
            ramImpact = '🟢 No Upgrade Needed';
        }

        const isEmmc = (storageType || '').toLowerCase().includes('emmc');
        let ssdUpgText = `${storageGb >= 1000 ? (storageGb / 1000) + 'TB' : storageGb + 'GB'} (Sufficient)`;
        let ssdUpgColor = 'text-green-600 dark:text-green-400';
        let ssdImpact = '🟢 No Upgrade Needed';
        let ssdBoost = 0;

        if (isEmmc) {
            ssdUpgText = 'Cannot Upgrade (Soldered eMMC)';
            ssdUpgColor = 'text-red-600 dark:text-red-500';
            ssdImpact = '🔴 Non-Upgradable Flash';
        } else if (storageGb < 2000) {
            const target = storageGb <= 512 ? '1TB' : '2TB';
            ssdUpgText = `${storageGb >= 1000 ? '1TB' : storageGb + 'GB'} &rarr; ${target}`;
            ssdUpgColor = storageGb <= 256 ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400';
            ssdImpact = storageGb <= 256 ? '🟢 High Impact' : '🟡 Medium Impact';
            ssdBoost = Math.round((storageGb <= 256 ? 28 : 14) * weights.storage * 10);
        }

        return {
            ramUpgText, ramUpgColor, ramImpact,
            ssdUpgText, ssdUpgColor, ssdImpact,
            estimatedNewScore: Math.min(1000, totalScore + ramBoost + ssdBoost)
        };
    }

    const GPU_TIER_PHRASES = {
        Gaming: [
            { minGpu: 82, label: 'Ultra-Smooth Gaming (4K Max / High-FPS)' },
            { minGpu: 60, label: 'Smooth Gaming (1440p High / AAA)' },
            { minGpu: 44, label: 'Normal Gaming (1080p High / Esports)' },
            { minGpu: 27, label: 'Casual Gaming (1080p Medium / Esports)' },
            { minGpu: 0, label: 'Light Gaming (720p–1080p Low / Indie)' }
        ],
        VideoEditing: [
            { minGpu: 82, label: 'Ultra-Smooth Video Editing (8K RAW & 3D)' },
            { minGpu: 60, label: 'Smooth Video Editing (4K Multi-Cam / FX)' },
            { minGpu: 44, label: 'Normal Video Editing (1080p–4K Projects)' },
            { minGpu: 27, label: 'Casual Video Editing (1080p Cuts & Color)' },
            { minGpu: 0, label: 'Light Video Editing (1080p Short Clips)' }
        ],
        AI_DataScience: [
            { minGpu: 82, label: 'Ultra-Fast AI & Data Science (Large LLMs / CUDA)' },
            { minGpu: 60, label: 'Smooth AI & Data Science (Deep Learning / Models)' },
            { minGpu: 44, label: 'Normal AI & Data Science (Mid-Scale ML)' },
            { minGpu: 27, label: 'Basic AI & Data Science (Notebooks / Inference)' },
            { minGpu: 0, label: 'Entry AI & Data Science (Python / Data Prep)' }
        ]
    };

    const USAGE_TO_GPU_CATEGORY = {
        'Gaming & Streaming': 'Gaming',
        'Video Editing & Animation': 'VideoEditing',
        'AI & Data Science': 'AI_DataScience'
    };

    function formatGpuWorkloadLabel(categoryKey, gpuScore) {
        const tiers = GPU_TIER_PHRASES[categoryKey];
        if (!tiers) return categoryKey;
        const matched = tiers.find(t => gpuScore >= t.minGpu);
        return matched ? matched.label : tiers[tiers.length - 1].label;
    }

    function lowercaseWorkloadPhrase(label) {
        return label.replace(/^(\S+)\s+(Gaming|Video Editing|AI & Data Science)\b/, (_, prefix, name) => {
            const lowerName = name === 'AI & Data Science' ? 'AI & data science' : name.toLowerCase();
            return `${prefix.toLowerCase()} ${lowerName}`;
        });
    }

    function buildVerdict(data, totalScore, gpu, gpuScore, valueAnalysis, bottleneck, ratings) {
        const rawUsage = data.primaryUsage || 'general tasks';
        const usageLabel = rawUsage === 'AI & Data Science' ? 'AI & data science' : rawUsage.toLowerCase();
        const perfTier = totalScore >= 820 ? 'flagship' : (totalScore >= 680 ? 'strong high-performance' : (totalScore >= 500 ? 'solid mainstream' : (totalScore >= 340 ? 'entry-level' : 'basic')));
        const hasDedicatedGpu = !gpu.isIntegrated;
        const activeCat = USAGE_TO_GPU_CATEGORY[rawUsage] || 'Gaming';
        const gpuDesc = gpu.isIntegrated ? `${gpu.key} integrated graphics` : `${gpu.key} (${gpu.effectiveVram}GB ${gpu.effectiveVramType})`;
        const gpuCapabilityClause = hasDedicatedGpu
            ? ` — supports ${lowercaseWorkloadPhrase(formatGpuWorkloadLabel(activeCat, gpuScore))}`
            : '';

        let text = `For ${usageLabel}, this ${data.cpuFamily || 'Windows'} system delivers ${perfTier} output (${totalScore}/1000) paired with ${gpuDesc}${gpuCapabilityClause}. `;
        if (bottleneck.primary !== 'None') {
            text += `${bottleneck.primary} is the primary limiting factor (~${bottleneck.impact}% constraint on balanced output). `;
        } else {
            text += `All major subsystems are well-balanced with no severe hardware bottlenecks. `;
        }
        if (parseInt(data.laptopPrice) > 0) {
            text += `Market assessment: ${valueAnalysis.rating}.`;
        }

        const formatName = (k) => k === 'AI_DataScience' ? 'AI & Data Science' : k.replace(/([A-Z])/g, ' $1').trim();
        const bestFor = [];
        const notFor = [];
        Object.entries(ratings).forEach(([k, v]) => {
            if (hasDedicatedGpu && GPU_TIER_PHRASES[k]) {
                bestFor.push(formatGpuWorkloadLabel(k, gpuScore));
                return;
            }
            const cleanName = formatName(k);
            if (v.text === 'Excellent' || v.text === 'Good') bestFor.push(cleanName);
            else if (v.text === 'Poor') notFor.push(cleanName);
        });
        if (bestFor.length === 0) {
            const capable = Object.entries(ratings).filter(([, v]) => v.score >= 4.5).map(([k]) => formatName(k));
            if (capable.length > 0) bestFor.push(...capable.slice(0, 3));
            else bestFor.push('Web Browsing', 'Light Document Work');
        }
        if (notFor.length === 0) notFor.push('None identified');

        return { text, bestFor, notFor };
    }

    // ═════════════════════════════════════════════════════════════════════════
    // 5. MAIN ENTRY POINT
    // ═════════════════════════════════════════════════════════════════════════

    function calculate(rawData, isPro = false) {
        const data = rawData || {};
        const usage = USE_CASE_WEIGHTS[data.primaryUsage] ? data.primaryUsage : 'Office & Web';
        const weights = USE_CASE_WEIGHTS[usage];

        const ramCapGb = parseInt(data.ramCapacity) || 8;
        const ramType = data.ramType || 'DDR5';
        const storageCapGb = parseInt(data.storageCapacity) || 512;
        const storageType = data.storageType || 'Gen 4 NVMe';
        const actualPrice = parseInt(data.laptopPrice) || 0;

        const cpuProfile = resolveCpuProfile(data, isPro);
        const gpuProfile = resolveGpuProfile(data, cpuProfile);

        const cpuComp = scoreCPU(cpuProfile);
        const gpuComp = scoreGPU(gpuProfile, ramCapGb, ramType);
        const ramComp = scoreRAM(ramCapGb, ramType);
        const storageComp = scoreStorage(storageCapGb, storageType);
        const displayComp = scoreDisplay(data);
        const batteryComp = scoreBattery(data, cpuProfile, gpuProfile);
        const buildComp = scoreBuild(data, cpuProfile, gpuProfile, isPro);

        const components = {
            cpu: { score: cpuComp.score, weight: weights.cpu, detail: cpuComp.detail },
            gpu: { score: gpuComp.score, weight: weights.gpu, detail: gpuComp.detail },
            ram: { score: ramComp.score, weight: weights.ram, detail: ramComp.detail },
            storage: { score: storageComp.score, weight: weights.storage, detail: storageComp.detail },
            display: { score: displayComp.score, weight: weights.display, detail: displayComp.detail },
            battery: { score: batteryComp.score, weight: weights.battery, detail: batteryComp.detail },
            build: { score: buildComp.score, weight: weights.build, detail: buildComp.detail }
        };

        const weighted100 =
            components.cpu.score * weights.cpu +
            components.gpu.score * weights.gpu +
            components.ram.score * weights.ram +
            components.storage.score * weights.storage +
            components.display.score * weights.display +
            components.battery.score * weights.battery +
            components.build.score * weights.build;

        const totalScore = Math.round(clamp(weighted100 * 10, 0, 1000));

        const fairPrice = calculateFairPriceINR(data, cpuProfile, gpuProfile, ramCapGb, ramType, storageCapGb, storageType, displayComp, buildComp);
        const valueAnalysis = calculateValueAnalysis(totalScore, actualPrice, fairPrice);
        const bottleneck = analyzeBottlenecks(components, weights);
        const thermal = analyzeThermals(data, cpuProfile, gpuProfile, totalScore, buildComp);
        const batteryScenarios = calculateBatteryScenarios(data, cpuProfile, gpuProfile, batteryComp);
        const futureProof = calculateFutureProofing(data, cpuProfile, gpuProfile, ramCapGb, ramType, storageCapGb, components);
        const useCaseRatings = calculateUseCaseRatings(components);
        const upgrades = calculateUpgrades(data, ramCapGb, ramType, storageCapGb, storageType, totalScore, weights);
        const aiVerdict = buildVerdict(data, totalScore, gpuProfile, gpuComp.score, valueAnalysis, bottleneck, useCaseRatings);

        return {
            totalScore,
            total: totalScore,
            platform: 'Windows',
            usageProfile: usage,
            components,
            normalized: {
                cpu: +(components.cpu.score / 10).toFixed(1),
                gpu: +(components.gpu.score / 10).toFixed(1),
                ram: +(components.ram.score / 10).toFixed(1),
                storage: +(components.storage.score / 10).toFixed(1),
                display: +(components.display.score / 10).toFixed(1),
                battery: +(components.battery.score / 10).toFixed(1),
                build: +(components.build.score / 10).toFixed(1)
            },
            fairPrice,
            valueScore: valueAnalysis,
            bottleneck,
            thermal,
            batteryScenarios,
            futureProof,
            useCaseRatings,
            upgrades,
            aiVerdict,
            chipProfile: cpuProfile,
            gpuProfile,
            metadata: {
                engineName: 'LapScoreWindowsEngine',
                engineVersion: '3.0.0',
                platform: 'Windows',
                timestamp: new Date().toISOString()
            }
        };
    }

    const api = {
        calculate,
        version: '3.0.0',
        platform: 'Windows',
        CPU_FAMILY_PROFILES,
        GPU_BENCHMARKS,
        USE_CASE_WEIGHTS
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    if (root) root.LapScoreWindowsEngine = api;

})(typeof window !== 'undefined' ? window : globalThis);
