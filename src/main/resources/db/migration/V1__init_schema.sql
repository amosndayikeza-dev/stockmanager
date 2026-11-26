-- =========================================================
-- V1 - Schéma initial StockManager (MySQL 8)
-- =========================================================

-- ---------------------------------------------------------
-- Table: organizations
-- ---------------------------------------------------------
CREATE TABLE organizations (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    legal_identifier VARCHAR(50) NULL,
    address_line1 VARCHAR(255) NULL,
    postal_code VARCHAR(20) NULL,
    city VARCHAR(100) NULL,
    country_code VARCHAR(3) NOT NULL DEFAULT 'FRA',
    phone VARCHAR(30) NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'EUR',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- Table: users
-- ---------------------------------------------------------
CREATE TABLE users (
    id CHAR(36) PRIMARY KEY,
    organization_id CHAR(36) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('SUPERADMIN','STORE_MANAGER','STOCKIST','CASHIER') NOT NULL DEFAULT 'STOCKIST',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    biometric_token VARCHAR(255) NULL,
    last_login_at DATETIME(6) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),

    UNIQUE KEY uq_users_email (email),
    KEY idx_users_org_email (organization_id, email),
    CONSTRAINT fk_users_organization FOREIGN KEY (organization_id)
        REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- Table: categories
-- ---------------------------------------------------------
CREATE TABLE categories (
    id CHAR(36) PRIMARY KEY,
    organization_id CHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL,
    icon_name VARCHAR(50) NOT NULL DEFAULT 'tag',
    color_code VARCHAR(10) NOT NULL DEFAULT '#059669',
    display_order INT NOT NULL DEFAULT 0,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    KEY idx_categories_org (organization_id),
    CONSTRAINT fk_categories_organization FOREIGN KEY (organization_id)
        REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- Table: products (avec colonne status calculée)
-- ---------------------------------------------------------
CREATE TABLE products (
    id CHAR(36) PRIMARY KEY,
    organization_id CHAR(36) NOT NULL,
    category_id CHAR(36) NULL,
    name VARCHAR(200) NOT NULL,
    sku VARCHAR(100) NOT NULL,
    barcode VARCHAR(120) NULL,
    description TEXT NULL,
    image_url TEXT NULL,

    purchase_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    selling_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,

    current_quantity DECIMAL(12,2) NOT NULL DEFAULT 0,
    min_threshold DECIMAL(12,2) NOT NULL DEFAULT 5,
    unit ENUM('PCS','KG','G','L','ML','BOX','PACK') NOT NULL DEFAULT 'PCS',

    -- Colonne générée : recalculée automatiquement par MySQL
    status ENUM('IN_STOCK','LOW_STOCK','OUT_OF_STOCK') GENERATED ALWAYS AS (
        CASE
            WHEN current_quantity <= 0 THEN 'OUT_OF_STOCK'
            WHEN current_quantity <= min_threshold THEN 'LOW_STOCK'
            ELSE 'IN_STOCK'
        END
    ) STORED,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),

    UNIQUE KEY uq_products_org_sku (organization_id, sku),
    KEY idx_products_org_sku_barcode (organization_id, sku, barcode),
    KEY idx_products_org_category (organization_id, category_id),
    KEY idx_products_org_status (organization_id, status),

    CONSTRAINT fk_products_organization FOREIGN KEY (organization_id)
        REFERENCES organizations(id) ON DELETE CASCADE,
    CONSTRAINT fk_products_category FOREIGN KEY (category_id)
        REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- Table: stock_movements
-- ---------------------------------------------------------
CREATE TABLE stock_movements (
    id CHAR(36) PRIMARY KEY,
    organization_id CHAR(36) NOT NULL,
    product_id CHAR(36) NOT NULL,
    user_id CHAR(36) NULL,

    type ENUM('IN','OUT','ADJUSTMENT') NOT NULL,
    reason ENUM(
        'SUPPLIER_RESTOCK',
        'CUSTOMER_RETURN',
        'POS_SALE',
        'B2B_SALE',
        'BREAKAGE_DAMAGE',
        'EXPIRED_DLUO',
        'STORE_TRANSFER',
        'SAMPLE_GIFT',
        'INVENTORY_AUDIT'
    ) NOT NULL,

    quantity DECIMAL(12,2) NOT NULL,
    stock_before DECIMAL(12,2) NOT NULL,
    stock_after DECIMAL(12,2) NOT NULL,

    reference_document VARCHAR(100) NULL,
    notes TEXT NULL,
    is_critical_override BOOLEAN NOT NULL DEFAULT FALSE,

    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    KEY idx_movements_prod_date (product_id, created_at),
    KEY idx_movements_org_date (organization_id, created_at),

    CONSTRAINT fk_movements_organization FOREIGN KEY (organization_id)
        REFERENCES organizations(id) ON DELETE CASCADE,
    CONSTRAINT fk_movements_product FOREIGN KEY (product_id)
        REFERENCES products(id) ON DELETE CASCADE,
    CONSTRAINT fk_movements_user FOREIGN KEY (user_id)
        REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- Table: stock_alerts
-- ---------------------------------------------------------
CREATE TABLE stock_alerts (
    id CHAR(36) PRIMARY KEY,
    organization_id CHAR(36) NOT NULL,
    product_id CHAR(36) NOT NULL,
    movement_id CHAR(36) NULL,

    alert_level ENUM('LOW_STOCK','OUT_OF_STOCK','CRITICAL_DROP') NOT NULL,
    quantity_at_alert DECIMAL(12,2) NOT NULL,
    threshold_at_alert DECIMAL(12,2) NOT NULL,
    status ENUM('ACTIVE','ACKNOWLEDGED','RESOLVED') NOT NULL DEFAULT 'ACTIVE',

    notified_purchasing BOOLEAN NOT NULL DEFAULT FALSE,
    resolved_at DATETIME(6) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    KEY idx_alerts_org_status (organization_id, status),
    KEY idx_alerts_product (product_id),

    CONSTRAINT fk_alerts_organization FOREIGN KEY (organization_id)
        REFERENCES organizations(id) ON DELETE CASCADE,
    CONSTRAINT fk_alerts_product FOREIGN KEY (product_id)
        REFERENCES products(id) ON DELETE CASCADE,
    CONSTRAINT fk_alerts_movement FOREIGN KEY (movement_id)
        REFERENCES stock_movements(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
