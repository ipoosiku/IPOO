-- PostgreSQL Schema for IPOO Platform
-- Complete Database Setup with All Tables and Relationships

-- ============================================
-- 1. CREATE EXTENSIONS
-- ============================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- 2. CREATE ENUMS
-- ============================================
CREATE TYPE order_status AS ENUM (
    'pending',
    'confirmed',
    'processing',
    'out_for_delivery',
    'delivered',
    'cancelled',
    'rejected'
);

CREATE TYPE payment_status AS ENUM (
    'pending',
    'paid',
    'failed',
    'refunded'
);

CREATE TYPE payment_method AS ENUM (
    'cash',
    'mpesa',
    'credit',
    'bank_transfer',
    'stripe'
);

CREATE TYPE user_role AS ENUM (
    'super_admin',
    'admin',
    'staff',
    'viewer'
);

CREATE TYPE notification_type AS ENUM (
    'order_confirmed',
    'order_out_for_delivery',
    'order_delivered',
    'order_cancelled',
    'new_product',
    'promotion',
    'payment_received',
    'system'
);

-- ============================================
-- 3. USERS TABLE (Shopkeepers)
-- ============================================
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    pin_hash VARCHAR(255) NOT NULL,
    shop_name VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    address VARCHAR(255),
    area VARCHAR(100),
    landmark VARCHAR(255),
    email VARCHAR(100),
    profile_image VARCHAR(500),
    fcm_token VARCHAR(500),
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    credit_limit DECIMAL(10, 2) DEFAULT 0.00,
    outstanding_balance DECIMAL(10, 2) DEFAULT 0.00,
    total_orders INT DEFAULT 0,
    lifetime_value DECIMAL(10, 2) DEFAULT 0.00,
    last_order_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'blocked', 'suspended'))
);

CREATE INDEX idx_users_phone ON users(phone_number);
CREATE INDEX idx_users_area ON users(area);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_created ON users(created_at DESC);

-- ============================================
-- 4. CATEGORIES TABLE
-- ============================================
CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon_url VARCHAR(500),
    image_url VARCHAR(500),
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    product_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_active ON categories(is_active);
CREATE INDEX idx_categories_order ON categories(display_order);

-- ============================================
-- 5. PRODUCTS TABLE
-- ============================================
CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    description TEXT,
    category_id INT REFERENCES categories(category_id) ON DELETE SET NULL,
    brand VARCHAR(100),
    sku VARCHAR(50) UNIQUE,
    barcode VARCHAR(100),
    
    cost_price DECIMAL(10, 2) NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    markup_percent DECIMAL(5, 2),
    
    primary_image VARCHAR(500),
    image_gallery JSON,
    
    stock_status VARCHAR(20) DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock', 'out_of_stock', 'discontinued')),
    
    unit VARCHAR(50),
    weight_grams INT,
    dimensions JSON,
    
    tags JSON,
    search_keywords TEXT,
    
    views_count INT DEFAULT 0,
    orders_count INT DEFAULT 0,
    rating_avg DECIMAL(2, 1) DEFAULT 0.0,
    rating_count INT DEFAULT 0,
    
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_price ON products(selling_price);
CREATE INDEX idx_products_featured ON products(is_featured);
CREATE INDEX idx_products_stock ON products(stock_status);
CREATE INDEX idx_products_created ON products(created_at DESC);

-- ============================================
-- 6. ORDERS TABLE
-- ============================================
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    order_number VARCHAR(20) UNIQUE NOT NULL,
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
    
    items_total DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) DEFAULT 0.00,
    discount_amount DECIMAL(10, 2) DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    
    delivery_address VARCHAR(255) NOT NULL,
    delivery_latitude DECIMAL(10, 8),
    delivery_longitude DECIMAL(11, 8),
    delivery_phone VARCHAR(15) NOT NULL,
    delivery_notes TEXT,
    
    payment_method payment_method DEFAULT 'cash',
    payment_status payment_status DEFAULT 'pending',
    payment_reference VARCHAR(100),
    paid_at TIMESTAMP,
    
    status order_status DEFAULT 'pending',
    
    confirmed_at TIMESTAMP,
    processing_at TIMESTAMP,
    out_for_delivery_at TIMESTAMP,
    delivered_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    rejected_at TIMESTAMP,
    
    cancellation_reason TEXT,
    cancelled_by VARCHAR(20),
    
    source VARCHAR(20) DEFAULT 'app',
    supplier_notes TEXT,
    delivery_person VARCHAR(100),
    delivery_cost DECIMAL(10, 2),
    
    your_cost DECIMAL(10, 2),
    your_profit DECIMAL(10, 2),
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    CONSTRAINT valid_total CHECK (total_amount >= 0)
);

CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_date ON orders(created_at DESC);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);

-- ============================================
-- 7. ORDER_ITEMS TABLE
-- ============================================
CREATE TABLE order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(order_id) ON DELETE CASCADE,
    product_id INT REFERENCES products(product_id) ON DELETE SET NULL,
    
    product_name VARCHAR(200) NOT NULL,
    product_image VARCHAR(500),
    sku VARCHAR(50),
    
    cost_price DECIMAL(10, 2) NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    subtotal DECIMAL(10, 2) NOT NULL,
    
    item_cost DECIMAL(10, 2),
    item_profit DECIMAL(10, 2),
    
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- ============================================
-- 8. CART_ITEMS TABLE
-- ============================================
CREATE TABLE cart_items (
    cart_item_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
    product_id INT REFERENCES products(product_id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(user_id, product_id)
);

CREATE INDEX idx_cart_user ON cart_items(user_id);
CREATE INDEX idx_cart_product ON cart_items(product_id);

-- ============================================
-- 9. OTP_CODES TABLE
-- ============================================
CREATE TABLE otp_codes (
    otp_id SERIAL PRIMARY KEY,
    phone_number VARCHAR(15) NOT NULL,
    otp_code VARCHAR(6) NOT NULL,
    purpose VARCHAR(20) DEFAULT 'login' CHECK (purpose IN ('login', 'register', 'password_reset')),
    expires_at TIMESTAMP NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP,
    attempts INT DEFAULT 0,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_otp_phone ON otp_codes(phone_number);
CREATE INDEX idx_otp_verified ON otp_codes(verified);
CREATE INDEX idx_otp_expires ON otp_codes(expires_at);

-- ============================================
-- 10. ADMIN_USERS TABLE
-- ============================================
CREATE TABLE admin_users (
    admin_id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    phone_number VARCHAR(15),
    role user_role DEFAULT 'admin',
    permissions JSON,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    created_by INT REFERENCES admin_users(admin_id)
);

CREATE INDEX idx_admin_username ON admin_users(username);
CREATE INDEX idx_admin_email ON admin_users(email);
CREATE INDEX idx_admin_role ON admin_users(role);

-- ============================================
-- 11. NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE notifications (
    notification_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    data JSON,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

-- ============================================
-- 12. ORDER_STATUS_HISTORY TABLE
-- ============================================
CREATE TABLE order_status_history (
    history_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(order_id) ON DELETE CASCADE,
    old_status VARCHAR(30),
    new_status VARCHAR(30) NOT NULL,
    changed_by VARCHAR(20),
    changed_by_id INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_status_history_order ON order_status_history(order_id);
CREATE INDEX idx_status_history_created ON order_status_history(created_at DESC);

-- ============================================
-- 13. BANNERS TABLE (For promotions)
-- ============================================
CREATE TABLE banners (
    banner_id SERIAL PRIMARY KEY,
    title VARCHAR(200),
    subtitle VARCHAR(200),
    image_url VARCHAR(500) NOT NULL,
    link_type VARCHAR(20) CHECK (link_type IN ('product', 'category', 'external', 'none')),
    link_value VARCHAR(200),
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    views_count INT DEFAULT 0,
    clicks_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_banners_active ON banners(is_active);
CREATE INDEX idx_banners_order ON banners(display_order);

-- ============================================
-- 14. ACTIVITY_LOGS TABLE (Audit trail)
-- ============================================
CREATE TABLE activity_logs (
    log_id SERIAL PRIMARY KEY,
    user_type VARCHAR(20),
    user_id INT,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INT,
    details JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activity_user ON activity_logs(user_type, user_id);
CREATE INDEX idx_activity_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX idx_activity_created ON activity_logs(created_at DESC);

-- ============================================
-- 15. SETTINGS TABLE
-- ============================================
CREATE TABLE settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT NOT NULL,
    data_type VARCHAR(20) DEFAULT 'string',
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT NOW(),
    updated_by INT REFERENCES admin_users(admin_id)
);

-- ============================================
-- 16. PAYMENT_TRANSACTIONS TABLE
-- ============================================
CREATE TABLE payment_transactions (
    transaction_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(order_id) ON DELETE SET NULL,
    user_id INT REFERENCES users(user_id) ON DELETE SET NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method payment_method NOT NULL,
    payment_status payment_status DEFAULT 'pending',
    transaction_reference VARCHAR(100),
    provider_response JSON,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_transactions_order ON payment_transactions(order_id);
CREATE INDEX idx_transactions_user ON payment_transactions(user_id);
CREATE INDEX idx_transactions_status ON payment_transactions(payment_status);

-- ============================================
-- 17. DELIVERY_ADDRESSES TABLE
-- ============================================
CREATE TABLE delivery_addresses (
    address_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    area VARCHAR(100),
    landmark VARCHAR(255),
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_delivery_addresses_user ON delivery_addresses(user_id);
CREATE INDEX idx_delivery_addresses_default ON delivery_addresses(is_default);

-- ============================================
-- 18. PAYMENT_METHODS TABLE
-- ============================================
CREATE TABLE payment_methods (
    payment_method_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    type payment_method NOT NULL,
    account_identifier VARCHAR(100),
    account_holder VARCHAR(100),
    is_default BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_payment_methods_user ON payment_methods(user_id);
CREATE INDEX idx_payment_methods_default ON payment_methods(is_default);

-- ============================================
-- Insert Default Data
-- ============================================

-- Default Categories
INSERT INTO categories (category_name, slug, display_order, is_active) VALUES
('All Products', 'all-products', 0, TRUE),
('Cooking Oil', 'cooking-oil', 1, TRUE),
('Flour & Rice', 'flour-rice', 2, TRUE),
('Beverages', 'beverages', 3, TRUE),
('Seasoning', 'seasoning', 4, TRUE),
('Soap & Detergents', 'soap-detergents', 5, TRUE),
('Sugar & Salt', 'sugar-salt', 6, TRUE),
('Snacks', 'snacks', 7, TRUE),
('Dairy', 'dairy', 8, TRUE);

-- Default Settings
INSERT INTO settings (setting_key, setting_value, data_type, description, is_public) VALUES
('app_name', 'IPOO', 'string', 'Application name', true),
('delivery_fee', '0', 'number', 'Default delivery fee', true),
('min_order_amount', '0', 'number', 'Minimum order amount', true),
('max_order_amount', '50000', 'number', 'Maximum order amount', true),
('order_cancellation_time', '30', 'number', 'Minutes to cancel order', true),
('maintenance_mode', 'false', 'boolean', 'Is app in maintenance', true),
('support_phone', '0712345678', 'string', 'Support phone number', true),
('support_email', 'support@ipoo.co.ke', 'string', 'Support email', true);
