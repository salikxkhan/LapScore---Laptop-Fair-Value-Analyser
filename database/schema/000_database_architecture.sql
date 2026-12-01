-- ═══════════════════════════════════════════════════════════════════════════════
-- LapScore — Large Laptop Database Architecture
-- Master Schema Definition (SQL — PostgreSQL Compatible)
-- ═══════════════════════════════════════════════════════════════════════════════
--
-- ABSOLUTE RESTRICTION:
--   • This file contains ONLY the database schema.
--   • NO laptop data, NO sample records, NO INSERT statements.
--   • The database is designed to be populated later without code changes.
--
-- Architecture:
--   Brand → Family → Model → Configuration → Specifications
--   Each configuration links to normalized CPU, GPU, Display, etc. entities.
--
-- ═══════════════════════════════════════════════════════════════════════════════


-- ─────────────────────────────────────────────────────────────────────────────
-- 1. BRANDS
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS brands (
    id                  SERIAL PRIMARY KEY,
    brand_name          VARCHAR(100)  NOT NULL UNIQUE,
    brand_slug          VARCHAR(100)  NOT NULL UNIQUE,   -- lowercase, url-safe
    brand_logo_url      TEXT,
    country_of_origin   VARCHAR(100),
    website_url         TEXT,
    is_active           BOOLEAN       NOT NULL DEFAULT TRUE,
    sort_order          INTEGER       NOT NULL DEFAULT 0,
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_brands_slug ON brands (brand_slug);
CREATE INDEX idx_brands_active ON brands (is_active);


-- ─────────────────────────────────────────────────────────────────────────────
-- 2. LAPTOP FAMILIES / SERIES
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_families (
    id                  SERIAL PRIMARY KEY,
    brand_id            INTEGER       NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    family_name         VARCHAR(200)  NOT NULL,
    family_slug         VARCHAR(200)  NOT NULL,
    parent_family_id    INTEGER       REFERENCES laptop_families(id) ON DELETE SET NULL,
    category            VARCHAR(50),   -- 'consumer', 'gaming', 'business', 'workstation', 'chromebook'
    is_active           BOOLEAN       NOT NULL DEFAULT TRUE,
    sort_order          INTEGER       NOT NULL DEFAULT 0,
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_brand_family UNIQUE (brand_id, family_slug)
);

CREATE INDEX idx_families_brand ON laptop_families (brand_id);
CREATE INDEX idx_families_slug ON laptop_families (family_slug);
CREATE INDEX idx_families_parent ON laptop_families (parent_family_id);
CREATE INDEX idx_families_category ON laptop_families (category);


-- ─────────────────────────────────────────────────────────────────────────────
-- 3. CPUs (Normalized — reusable across many laptops)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cpus (
    id                      SERIAL PRIMARY KEY,
    cpu_brand               VARCHAR(50)   NOT NULL,   -- 'Intel', 'AMD', 'Apple', 'Qualcomm'
    cpu_family              VARCHAR(100)  NOT NULL,   -- 'Core i7', 'Ryzen 7', 'M4 Pro'
    cpu_model               VARCHAR(200),             -- 'i7-14700HX', 'Ryzen 7 8845HS'
    cpu_generation          VARCHAR(100),             -- '14th Gen', 'Ryzen 9000', 'M4'
    cpu_suffix              VARCHAR(30),              -- 'HX', 'H', 'U', 'Pro', 'Max'
    cpu_architecture        VARCHAR(100),             -- 'Raptor Lake', 'Zen 5', 'Oryon'
    cpu_process_node        VARCHAR(30),              -- '4nm', '5nm', '7nm'

    total_cores             SMALLINT,
    performance_cores       SMALLINT,
    efficiency_cores        SMALLINT,
    total_threads           SMALLINT,
    base_clock_ghz          DECIMAL(4,2),
    boost_clock_ghz         DECIMAL(4,2),
    tdp_watts               SMALLINT,
    configurable_tdp_up     SMALLINT,
    configurable_tdp_down   SMALLINT,

    has_npu                 BOOLEAN,
    npu_tops                DECIMAL(6,1),             -- NPU performance in TOPS

    integrated_gpu_name     VARCHAR(200),             -- 'Intel Iris Xe', 'Radeon 780M'
    integrated_gpu_brand    VARCHAR(50),

    benchmark_single_core   INTEGER,                  -- normalized benchmark score
    benchmark_multi_core    INTEGER,

    launch_year             SMALLINT,
    is_active               BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_cpu_identity UNIQUE (cpu_brand, cpu_model, cpu_generation, cpu_suffix)
);

CREATE INDEX idx_cpus_brand ON cpus (cpu_brand);
CREATE INDEX idx_cpus_family ON cpus (cpu_family);
CREATE INDEX idx_cpus_model ON cpus (cpu_model);
CREATE INDEX idx_cpus_generation ON cpus (cpu_generation);
CREATE INDEX idx_cpus_suffix ON cpus (cpu_suffix);
CREATE INDEX idx_cpus_brand_family ON cpus (cpu_brand, cpu_family);


-- ─────────────────────────────────────────────────────────────────────────────
-- 4. GPUs (Normalized — reusable across many laptops)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gpus (
    id                      SERIAL PRIMARY KEY,
    gpu_brand               VARCHAR(50)   NOT NULL,   -- 'NVIDIA', 'AMD', 'Intel', 'Apple', 'Qualcomm'
    gpu_family              VARCHAR(100)  NOT NULL,   -- 'GeForce RTX 40 Series', 'Radeon RX 7000M'
    gpu_model               VARCHAR(200),             -- 'RTX 4070', 'Radeon RX 7600M XT'
    gpu_architecture        VARCHAR(100),             -- 'Ada Lovelace', 'RDNA 3', 'Apple GPU'
    gpu_generation          VARCHAR(50),

    is_dedicated            BOOLEAN       NOT NULL DEFAULT TRUE,
    vram_gb                 SMALLINT,                 -- NULL for integrated/unified
    vram_type               VARCHAR(30),              -- 'GDDR6', 'GDDR6X', 'HBM3'
    gpu_tgp_watts           SMALLINT,                 -- Total Graphics Power
    gpu_tgp_max_watts       SMALLINT,                 -- Max dynamic boost TGP

    -- Apple-specific
    apple_gpu_cores         SMALLINT,
    apple_unified_memory_gb SMALLINT,

    -- Shared memory for integrated GPUs
    shared_memory           BOOLEAN       DEFAULT FALSE,

    -- Gaming features
    ray_tracing_support     BOOLEAN,
    dlss_support            VARCHAR(30),              -- 'DLSS 3.0', 'DLSS 3.5'
    fsr_support             VARCHAR(30),              -- 'FSR 3.0'
    xess_support            VARCHAR(30),

    benchmark_score         INTEGER,
    launch_year             SMALLINT,
    is_active               BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_gpu_identity UNIQUE (gpu_brand, gpu_model, gpu_architecture)
);

CREATE INDEX idx_gpus_brand ON gpus (gpu_brand);
CREATE INDEX idx_gpus_family ON gpus (gpu_family);
CREATE INDEX idx_gpus_model ON gpus (gpu_model);
CREATE INDEX idx_gpus_dedicated ON gpus (is_dedicated);
CREATE INDEX idx_gpus_brand_family ON gpus (gpu_brand, gpu_family);


-- ─────────────────────────────────────────────────────────────────────────────
-- 5. DISPLAYS (Normalized — reusable)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS displays (
    id                      SERIAL PRIMARY KEY,
    display_size_inches     DECIMAL(4,1),             -- 13.6, 14.2, 15.6, 16.0
    horizontal_resolution   SMALLINT,
    vertical_resolution     SMALLINT,
    resolution_label        VARCHAR(50),              -- 'FHD (1080p)', 'QHD (2K)', '3K', '4K'
    aspect_ratio            VARCHAR(10),              -- '16:9', '16:10', '3:2'
    panel_type              VARCHAR(50)   NOT NULL,   -- 'IPS', 'OLED', 'Mini LED', 'TN/VA'
    display_technology      VARCHAR(100),             -- 'Liquid Retina XDR', 'AMOLED'
    refresh_rate_hz         SMALLINT      NOT NULL DEFAULT 60,
    max_refresh_rate_hz     SMALLINT,
    adaptive_refresh        BOOLEAN       DEFAULT FALSE,

    brightness_nits         SMALLINT,
    peak_brightness_nits    SMALLINT,                 -- HDR peak
    contrast_ratio          VARCHAR(30),              -- '1000000:1'

    color_gamut             VARCHAR(50),              -- '100% DCI-P3'
    srgb_coverage           SMALLINT,                 -- percentage
    dci_p3_coverage         SMALLINT,
    adobe_rgb_coverage      SMALLINT,

    touch_support           BOOLEAN       DEFAULT FALSE,
    stylus_support          BOOLEAN       DEFAULT FALSE,
    hdr_support             VARCHAR(30),              -- 'HDR400', 'HDR600', 'HDR1000'
    dolby_vision            BOOLEAN       DEFAULT FALSE,
    g_sync                  BOOLEAN       DEFAULT FALSE,
    freesync                BOOLEAN       DEFAULT FALSE,
    response_time_ms        DECIMAL(4,1),

    is_active               BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_displays_size ON displays (display_size_inches);
CREATE INDEX idx_displays_resolution ON displays (resolution_label);
CREATE INDEX idx_displays_panel ON displays (panel_type);
CREATE INDEX idx_displays_refresh ON displays (refresh_rate_hz);


-- ─────────────────────────────────────────────────────────────────────────────
-- 6. LAPTOP MODELS (core entity linking brand + family)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_models (
    id                  SERIAL PRIMARY KEY,
    brand_id            INTEGER       NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    family_id           INTEGER       REFERENCES laptop_families(id) ON DELETE SET NULL,

    model_name          VARCHAR(300)  NOT NULL,       -- 'ASUS ROG Zephyrus G16 (2024)'
    model_number        VARCHAR(200)  NOT NULL,       -- 'GU605MV' (display value)
    normalized_model    VARCHAR(200)  NOT NULL,       -- 'gu605mv' (search key)

    model_year          SMALLINT,
    launch_date         DATE,
    discontinuation_date DATE,
    status              VARCHAR(30)   NOT NULL DEFAULT 'active',
                        -- 'active', 'discontinued', 'upcoming', 'legacy'

    form_factor         VARCHAR(50),                  -- 'clamshell', '2-in-1', 'detachable'
    target_audience     VARCHAR(50),                  -- 'consumer', 'gaming', 'business', 'creator'

    is_active           BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_model_number UNIQUE (brand_id, normalized_model)
);

-- ★ PRIMARY LOOKUP INDEX — model_number search must be hyper-fast
CREATE INDEX idx_models_normalized ON laptop_models (normalized_model);
CREATE INDEX idx_models_model_number ON laptop_models (model_number);
CREATE INDEX idx_models_brand ON laptop_models (brand_id);
CREATE INDEX idx_models_family ON laptop_models (family_id);
CREATE INDEX idx_models_brand_family ON laptop_models (brand_id, family_id);
CREATE INDEX idx_models_year ON laptop_models (model_year);
CREATE INDEX idx_models_status ON laptop_models (status);

-- Composite search indexes
CREATE INDEX idx_models_brand_normalized ON laptop_models (brand_id, normalized_model);
CREATE INDEX idx_models_full_lookup ON laptop_models (brand_id, family_id, normalized_model);


-- ─────────────────────────────────────────────────────────────────────────────
-- 7. LAPTOP CONFIGURATIONS
--    (One model can have multiple RAM/storage/region configurations)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_configurations (
    id                      SERIAL PRIMARY KEY,
    model_id                INTEGER       NOT NULL REFERENCES laptop_models(id) ON DELETE CASCADE,

    -- Configuration identity
    variant_name            VARCHAR(300),             -- '16GB/1TB, RTX 4070, Silver'
    sku                     VARCHAR(200),
    part_number             VARCHAR(200),
    variant_code            VARCHAR(100),
    configuration_code      VARCHAR(200),

    -- Regional identity
    region                  VARCHAR(50),              -- 'IN', 'US', 'EU', 'Global'
    country                 VARCHAR(100),
    market                  VARCHAR(50),              -- 'India', 'North America'

    -- Component references (normalized)
    cpu_id                  INTEGER       REFERENCES cpus(id) ON DELETE SET NULL,
    gpu_id                  INTEGER       REFERENCES gpus(id) ON DELETE SET NULL,
    display_id              INTEGER       REFERENCES displays(id) ON DELETE SET NULL,

    -- Memory
    ram_capacity_gb         SMALLINT,
    ram_type                VARCHAR(30),              -- 'DDR5', 'LPDDR5X', 'Unified'
    ram_speed_mhz           SMALLINT,
    ram_channels            SMALLINT,                 -- 1 = single, 2 = dual
    ram_soldered            BOOLEAN,
    ram_upgradeable         BOOLEAN,
    ram_slots               SMALLINT,
    ram_max_supported_gb    SMALLINT,

    -- Storage
    storage_capacity_gb     INTEGER,
    storage_type            VARCHAR(50),              -- 'Gen 4 NVMe', 'Gen 5 NVMe', 'SATA SSD'
    storage_interface       VARCHAR(50),              -- 'PCIe 4.0 x4', 'PCIe 5.0 x4'
    storage_generation      VARCHAR(20),              -- 'Gen 3', 'Gen 4', 'Gen 5'
    storage_slots           SMALLINT,
    storage_upgradeable     BOOLEAN,
    max_storage_supported   VARCHAR(50),              -- '2x 2TB'

    -- Battery
    battery_capacity_wh     DECIMAL(5,1),             -- ★ CORE LapScore field
    battery_type            VARCHAR(50),              -- 'Li-Po', 'Li-Ion'
    battery_cell_count      SMALLINT,
    charger_wattage         SMALLINT,
    charging_interface      VARCHAR(50),              -- 'USB-C', 'Barrel'
    fast_charging            BOOLEAN,
    usb_c_charging          BOOLEAN,
    estimated_battery_life_hrs DECIMAL(4,1),

    -- Build & Physical
    build_material          VARCHAR(100),             -- 'Aluminum', 'Plastic', 'Mixed'
    weight_kg               DECIMAL(4,2),
    height_mm               DECIMAL(5,1),
    width_mm                DECIMAL(5,1),
    depth_mm                DECIMAL(5,1),
    chassis_type            VARCHAR(50),
    hinge_design            VARCHAR(50),              -- '360°', 'standard', 'lift-hinge'
    durability_rating       VARCHAR(100),
    military_standard       VARCHAR(50),              -- 'MIL-STD-810H'

    -- Cooling
    cooling_type            VARCHAR(100),             -- 'Dual-fan', 'Vapor chamber', 'Fanless'
    fan_count               SMALLINT,
    heat_pipes              SMALLINT,
    vapor_chamber           BOOLEAN       DEFAULT FALSE,
    liquid_metal            BOOLEAN       DEFAULT FALSE,
    thermal_design_power    SMALLINT,                 -- System TDP
    performance_mode        VARCHAR(100),             -- 'Silent / Balanced / Performance'

    -- Operating System
    operating_system        VARCHAR(100),             -- 'Windows 11 Home'
    os_version              VARCHAR(50),
    os_edition              VARCHAR(50),              -- 'Home', 'Pro'

    -- Keyboard, Camera, Audio
    keyboard_type           VARCHAR(50),              -- 'Membrane', 'Mechanical', 'Scissor'
    backlit_keyboard        BOOLEAN,
    rgb_keyboard            BOOLEAN,
    numeric_keypad          BOOLEAN,
    fingerprint_reader      BOOLEAN,
    webcam_resolution       VARCHAR(50),              -- '1080p IR', '720p'
    ir_camera               BOOLEAN,
    privacy_shutter         BOOLEAN,
    microphone_count        SMALLINT,
    speaker_configuration   VARCHAR(100),             -- '2x 2W Harman Kardon'
    dolby_audio             BOOLEAN,
    spatial_audio           BOOLEAN,

    -- Connectivity (basic / summary fields; detailed ports in child table)
    wifi_standard           VARCHAR(30),              -- 'Wi-Fi 6E', 'Wi-Fi 7'
    bluetooth_version       VARCHAR(10),              -- '5.3', '5.4'
    cellular                BOOLEAN       DEFAULT FALSE,
    nfc                     BOOLEAN       DEFAULT FALSE,

    -- GPU-specific overrides at configuration level
    gpu_tgp_actual          SMALLINT,                 -- Actual TGP in this config
    mux_switch              BOOLEAN,
    advanced_optimus        BOOLEAN,

    -- Pricing
    launch_price            INTEGER,                  -- MSRP at launch (in local currency)
    current_price           INTEGER,                  -- Current market price
    price_currency          VARCHAR(5)    DEFAULT 'INR',

    -- Data Quality Metadata
    data_source             VARCHAR(200),
    source_url              TEXT,
    source_name             VARCHAR(200),
    verification_status     VARCHAR(30)   NOT NULL DEFAULT 'unverified',
                            -- 'verified', 'partially_verified', 'unverified', 'deprecated'
    verified_at             TIMESTAMPTZ,
    confidence_level        SMALLINT,                 -- 0-100
    completeness_percentage SMALLINT,                 -- 0-100
    data_version            INTEGER       NOT NULL DEFAULT 1,

    is_active               BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_config_identity UNIQUE (model_id, sku),
    CONSTRAINT chk_verification CHECK (
        verification_status IN ('verified', 'partially_verified', 'unverified', 'deprecated')
    ),
    CONSTRAINT chk_confidence CHECK (
        confidence_level IS NULL OR (confidence_level >= 0 AND confidence_level <= 100)
    ),
    CONSTRAINT chk_completeness CHECK (
        completeness_percentage IS NULL OR (completeness_percentage >= 0 AND completeness_percentage <= 100)
    )
);

CREATE INDEX idx_configs_model ON laptop_configurations (model_id);
CREATE INDEX idx_configs_cpu ON laptop_configurations (cpu_id);
CREATE INDEX idx_configs_gpu ON laptop_configurations (gpu_id);
CREATE INDEX idx_configs_display ON laptop_configurations (display_id);
CREATE INDEX idx_configs_region ON laptop_configurations (region);
CREATE INDEX idx_configs_sku ON laptop_configurations (sku);
CREATE INDEX idx_configs_variant ON laptop_configurations (variant_code);
CREATE INDEX idx_configs_model_region ON laptop_configurations (model_id, region);
CREATE INDEX idx_configs_verification ON laptop_configurations (verification_status);
CREATE INDEX idx_configs_price ON laptop_configurations (current_price);


-- ─────────────────────────────────────────────────────────────────────────────
-- 8. LAPTOP PORTS (Normalized child table — multiple ports per config)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_ports (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL REFERENCES laptop_configurations(id) ON DELETE CASCADE,
    port_type               VARCHAR(50)   NOT NULL,   -- 'USB-A', 'USB-C', 'Thunderbolt 4', 'HDMI'
    port_version            VARCHAR(30),              -- '3.2 Gen 2', '2.1'
    port_count              SMALLINT      NOT NULL DEFAULT 1,
    supports_charging       BOOLEAN       DEFAULT FALSE,
    supports_display        BOOLEAN       DEFAULT FALSE,
    supports_data           BOOLEAN       DEFAULT TRUE,
    notes                   TEXT,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ports_config ON laptop_ports (configuration_id);
CREATE INDEX idx_ports_type ON laptop_ports (port_type);


-- ─────────────────────────────────────────────────────────────────────────────
-- 9. UPGRADEABILITY METADATA
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_upgradeability (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL UNIQUE REFERENCES laptop_configurations(id) ON DELETE CASCADE,

    ram_upgradeable         BOOLEAN,
    ram_slots               SMALLINT,
    storage_upgradeable     BOOLEAN,
    storage_slots           SMALLINT,
    wifi_card_replaceable   BOOLEAN,
    battery_replaceable     BOOLEAN,
    display_replaceable     BOOLEAN,
    keyboard_replaceable    BOOLEAN,

    upgradeability_score    SMALLINT,                 -- Calculated: 0-100
    repairability_score     SMALLINT,                 -- Calculated: 0-100

    ifixit_score            DECIMAL(3,1),
    teardown_url            TEXT,

    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_upgrade_config ON laptop_upgradeability (configuration_id);


-- ─────────────────────────────────────────────────────────────────────────────
-- 10. GAMING SPECIFICATIONS (Optional per configuration)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_gaming_specs (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL UNIQUE REFERENCES laptop_configurations(id) ON DELETE CASCADE,

    gaming_supported        BOOLEAN       NOT NULL DEFAULT FALSE,
    gpu_tgp                 SMALLINT,
    mux_switch              BOOLEAN,
    advanced_optimus        BOOLEAN,
    resizable_bar           BOOLEAN,

    directx_support         VARCHAR(20),              -- 'DirectX 12 Ultimate'
    vulkan_support          VARCHAR(20),
    ray_tracing_support     BOOLEAN,
    dlss_support            VARCHAR(30),
    fsr_support             VARCHAR(30),
    xess_support            VARCHAR(30),

    -- Future: link to game performance database
    -- game_performance_id  INTEGER REFERENCES game_performance_profiles(id),

    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_gaming_config ON laptop_gaming_specs (configuration_id);
CREATE INDEX idx_gaming_supported ON laptop_gaming_specs (gaming_supported);


-- ─────────────────────────────────────────────────────────────────────────────
-- 11. PROFESSIONAL WORKLOAD COMPATIBILITY (Optional metadata)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_workload_compatibility (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL UNIQUE REFERENCES laptop_configurations(id) ON DELETE CASCADE,

    -- Suitability ratings (0-100, NULL = not evaluated)
    video_editing           SMALLINT,
    three_d_rendering       SMALLINT,
    cad                     SMALLINT,
    programming             SMALLINT,
    software_development    SMALLINT,
    machine_learning        SMALLINT,
    ai_workloads            SMALLINT,
    data_science            SMALLINT,
    content_creation        SMALLINT,
    office_work             SMALLINT,
    gaming                  SMALLINT,
    music_production        SMALLINT,
    photo_editing           SMALLINT,

    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_workload_config ON laptop_workload_compatibility (configuration_id);


-- ─────────────────────────────────────────────────────────────────────────────
-- 12. OPERATING SYSTEM SUPPORT (Multiple OS per configuration)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS laptop_os_support (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL REFERENCES laptop_configurations(id) ON DELETE CASCADE,
    os_name                 VARCHAR(100)  NOT NULL,   -- 'Windows 11', 'macOS Sequoia', 'ChromeOS'
    os_version              VARCHAR(50),
    os_edition              VARCHAR(50),              -- 'Home', 'Pro', 'Enterprise'
    is_preinstalled         BOOLEAN       NOT NULL DEFAULT FALSE,
    is_supported            BOOLEAN       NOT NULL DEFAULT TRUE,
    notes                   TEXT,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_os_config ON laptop_os_support (configuration_id);
CREATE INDEX idx_os_name ON laptop_os_support (os_name);


-- ─────────────────────────────────────────────────────────────────────────────
-- 13. MODEL NUMBER LOOKUP TABLE (Fast search with normalization)
-- ─────────────────────────────────────────────────────────────────────────────
--
-- This is a denormalized search-acceleration table.
-- Every model number, SKU, part number, and variant code is indexed here
-- for sub-millisecond lookups. The autofill engine queries THIS table.
--
CREATE TABLE IF NOT EXISTS model_lookup (
    id                      SERIAL PRIMARY KEY,
    configuration_id        INTEGER       NOT NULL REFERENCES laptop_configurations(id) ON DELETE CASCADE,
    model_id                INTEGER       NOT NULL REFERENCES laptop_models(id) ON DELETE CASCADE,
    brand_id                INTEGER       NOT NULL REFERENCES brands(id) ON DELETE CASCADE,

    -- Original values (displayed to user)
    lookup_value            VARCHAR(300)  NOT NULL,   -- The original model number / SKU / part
    lookup_type             VARCHAR(30)   NOT NULL,   -- 'model_number', 'sku', 'part_number', 'variant_code'

    -- Normalized value (used for search)
    normalized_value        VARCHAR(300)  NOT NULL,   -- lowercase, no spaces/hyphens/slashes

    -- Display helpers
    display_label           VARCHAR(500),             -- 'HP OmniBook Ultra 14-fd0010TU (16GB/512GB)'
    brand_name              VARCHAR(100),
    family_name             VARCHAR(200),

    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ★ CRITICAL: Primary search indexes for autofill
CREATE INDEX idx_lookup_normalized ON model_lookup (normalized_value);
CREATE INDEX idx_lookup_value ON model_lookup (lookup_value);
CREATE INDEX idx_lookup_brand ON model_lookup (brand_id);
CREATE INDEX idx_lookup_type ON model_lookup (lookup_type);
CREATE INDEX idx_lookup_brand_normalized ON model_lookup (brand_id, normalized_value);

-- Full-text search index (for fuzzy matching)
-- CREATE INDEX idx_lookup_fulltext ON model_lookup USING gin (to_tsvector('english', lookup_value));


-- ─────────────────────────────────────────────────────────────────────────────
-- 14. LAPSCORE FIELD MAPPING
--     Maps database fields to existing LapScore form field IDs
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lapscore_field_mapping (
    id                      SERIAL PRIMARY KEY,
    db_field_path           VARCHAR(200)  NOT NULL UNIQUE,  -- 'configuration.cpu.cpu_brand'
    form_field_id           VARCHAR(100)  NOT NULL,         -- 'cpuBrand'
    form_field_type         VARCHAR(30)   NOT NULL,         -- 'select', 'input', 'hidden', 'slider'
    value_transform         VARCHAR(50),                    -- 'direct', 'lookup', 'map', 'calculate'
    value_map               JSONB,                          -- Optional: { "NVIDIA": "NVIDIA", ... }
    is_required             BOOLEAN       NOT NULL DEFAULT FALSE,
    section_name            VARCHAR(100),                   -- 'Context & Budget', 'Processor (CPU)'
    sort_order              INTEGER       NOT NULL DEFAULT 0,
    notes                   TEXT,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_mapping_field ON lapscore_field_mapping (form_field_id);
CREATE INDEX idx_mapping_section ON lapscore_field_mapping (section_name);


-- ─────────────────────────────────────────────────────────────────────────────
-- 15. DATA IMPORT LOG (Track data quality over time)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS data_import_log (
    id                      SERIAL PRIMARY KEY,
    import_batch_id         VARCHAR(100)  NOT NULL,
    source_name             VARCHAR(200)  NOT NULL,
    source_type             VARCHAR(50),              -- 'manufacturer', 'scraper', 'manual', 'api'
    records_imported        INTEGER       NOT NULL DEFAULT 0,
    records_updated         INTEGER       NOT NULL DEFAULT 0,
    records_failed          INTEGER       NOT NULL DEFAULT 0,
    error_log               JSONB,
    import_status           VARCHAR(30)   NOT NULL DEFAULT 'pending',
                            -- 'pending', 'in_progress', 'completed', 'failed'
    started_at              TIMESTAMPTZ,
    completed_at            TIMESTAMPTZ,
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_import_batch ON data_import_log (import_batch_id);
CREATE INDEX idx_import_status ON data_import_log (import_status);


-- ═══════════════════════════════════════════════════════════════════════════════
-- NORMALIZATION FUNCTION
-- Strips spaces, hyphens, slashes, and lowercases for consistent lookups
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION normalize_model_number(input TEXT)
RETURNS TEXT AS $$
BEGIN
    RETURN LOWER(
        REGEXP_REPLACE(
            REGEXP_REPLACE(
                TRIM(input),
                '[\s\-\/\\()]+', '', 'g'   -- Remove spaces, hyphens, slashes, parens
            ),
            '\s+', '', 'g'                  -- Remove any remaining whitespace
        )
    );
END;
$$ LANGUAGE plpgsql IMMUTABLE;


-- ═══════════════════════════════════════════════════════════════════════════════
-- TRIGGER: Auto-normalize model numbers on INSERT/UPDATE
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION trg_normalize_model()
RETURNS TRIGGER AS $$
BEGIN
    NEW.normalized_model := normalize_model_number(NEW.model_number);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_normalize_laptop_model
    BEFORE INSERT OR UPDATE OF model_number
    ON laptop_models
    FOR EACH ROW
    EXECUTE FUNCTION trg_normalize_model();

CREATE OR REPLACE FUNCTION trg_normalize_lookup()
RETURNS TRIGGER AS $$
BEGIN
    NEW.normalized_value := normalize_model_number(NEW.lookup_value);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_normalize_lookup_value
    BEFORE INSERT OR UPDATE OF lookup_value
    ON model_lookup
    FOR EACH ROW
    EXECUTE FUNCTION trg_normalize_lookup();


-- ═══════════════════════════════════════════════════════════════════════════════
-- VIEWS: Convenient denormalized views for the autofill API
-- ═══════════════════════════════════════════════════════════════════════════════

-- Full laptop specification view (joins all tables for autofill)
CREATE OR REPLACE VIEW v_laptop_full AS
SELECT
    lm.id                       AS model_id,
    lm.model_name,
    lm.model_number,
    lm.normalized_model,
    lm.model_year,
    lm.status                   AS model_status,
    lm.form_factor,
    lm.target_audience,

    b.id                        AS brand_id,
    b.brand_name,
    b.brand_slug,

    lf.id                       AS family_id,
    lf.family_name,
    lf.category                 AS family_category,

    lc.id                       AS config_id,
    lc.variant_name,
    lc.sku,
    lc.part_number,
    lc.variant_code,
    lc.region,
    lc.country,

    -- CPU
    c.cpu_brand,
    c.cpu_family,
    c.cpu_model,
    c.cpu_generation,
    c.cpu_suffix,
    c.total_cores,
    c.tdp_watts                 AS cpu_tdp,
    c.has_npu,
    c.integrated_gpu_name,

    -- GPU
    g.gpu_brand,
    g.gpu_family,
    g.gpu_model,
    g.is_dedicated              AS has_dedicated_gpu,
    g.vram_gb                   AS gpu_vram,
    g.vram_type                 AS gpu_vram_type,
    g.gpu_tgp_watts,
    g.apple_gpu_cores,
    g.apple_unified_memory_gb,
    g.shared_memory             AS gpu_shared_memory,

    -- Memory
    lc.ram_capacity_gb,
    lc.ram_type,
    lc.ram_speed_mhz,

    -- Storage
    lc.storage_capacity_gb,
    lc.storage_type,

    -- Display
    d.display_size_inches,
    d.resolution_label,
    d.panel_type,
    d.refresh_rate_hz,

    -- Battery
    lc.battery_capacity_wh,
    lc.charger_wattage,

    -- Build
    lc.build_material,
    lc.weight_kg,

    -- Pricing
    lc.launch_price,
    lc.current_price,
    lc.price_currency,

    -- OS
    lc.operating_system,

    -- Data Quality
    lc.verification_status,
    lc.confidence_level,
    lc.completeness_percentage,
    lc.data_source,
    lc.data_version

FROM laptop_models lm
    INNER JOIN brands b             ON lm.brand_id = b.id
    LEFT  JOIN laptop_families lf   ON lm.family_id = lf.id
    INNER JOIN laptop_configurations lc ON lc.model_id = lm.id
    LEFT  JOIN cpus c               ON lc.cpu_id = c.id
    LEFT  JOIN gpus g               ON lc.gpu_id = g.id
    LEFT  JOIN displays d           ON lc.display_id = d.id
WHERE lm.is_active = TRUE
  AND lc.is_active = TRUE;


-- Brand + family hierarchy view (for cascading dropdowns)
CREATE OR REPLACE VIEW v_brand_family_hierarchy AS
SELECT
    b.id            AS brand_id,
    b.brand_name,
    b.brand_slug,
    lf.id           AS family_id,
    lf.family_name,
    lf.family_slug,
    lf.parent_family_id,
    lf.category,
    COUNT(DISTINCT lm.id)   AS model_count,
    COUNT(DISTINCT lc.id)   AS config_count
FROM brands b
    LEFT JOIN laptop_families lf        ON lf.brand_id = b.id
    LEFT JOIN laptop_models lm          ON lm.family_id = lf.id AND lm.is_active = TRUE
    LEFT JOIN laptop_configurations lc  ON lc.model_id = lm.id AND lc.is_active = TRUE
WHERE b.is_active = TRUE
  AND (lf.is_active = TRUE OR lf.id IS NULL)
GROUP BY b.id, b.brand_name, b.brand_slug, lf.id, lf.family_name, lf.family_slug, lf.parent_family_id, lf.category
ORDER BY b.sort_order, b.brand_name, lf.sort_order, lf.family_name;


-- ═══════════════════════════════════════════════════════════════════════════════
-- END OF SCHEMA
-- ═══════════════════════════════════════════════════════════════════════════════
