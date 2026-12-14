-- BILLING DB - MYSQL
CREATE DATABASE IF NOT EXISTS billing_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE billing_db;

-- Tạo bảng invoices
CREATE TABLE IF NOT EXISTS invoices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_code VARCHAR(60) NOT NULL UNIQUE,
    contract_id BIGINT NOT NULL,
    contract_code VARCHAR(50) NOT NULL,
    room_id BIGINT NOT NULL,
    room_number VARCHAR(50) NOT NULL,
    tenant_id BIGINT NOT NULL,
    monthly_rent DECIMAL(15,2) NOT NULL,
    deposit_amount DECIMAL(15,2) NOT NULL,
    total_amount DECIMAL(15,2) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'UNPAID',

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_invoice_status
        CHECK (status IN ('UNPAID', 'PAID', 'OVERDUE')),

    CONSTRAINT chk_invoice_amounts
        CHECK (
            monthly_rent >= 0
            AND deposit_amount >= 0
            AND total_amount >= 0
        ),
    INDEX idx_invoice_contract (contract_id),
    INDEX idx_invoice_tenant (tenant_id),
    INDEX idx_invoice_status (status)
) ENGINE=InnoDB;

-- Thêm dữ liệu mẫu nếu chưa tồn tại
INSERT INTO invoices (
    invoice_code,
    contract_id,
    contract_code,
    room_id,
    room_number,
    tenant_id,
    monthly_rent,
    deposit_amount,
    total_amount,
    due_date,
    status
)
SELECT 'INV001',1,'HD001',1,'P101',1,2500000,2500000,5000000,'2026-12-20','UNPAID'
WHERE NOT EXISTS (
    SELECT 1 FROM invoices
    WHERE invoice_code = 'INV001'
);

-- Kiểm tra dữ liệu
SELECT * FROM invoices;

-- Thống kê hóa đơn
SELECT
    status,
    COUNT(*) AS total_invoices,
    SUM(total_amount) AS total_amount
FROM invoices
GROUP BY status;
