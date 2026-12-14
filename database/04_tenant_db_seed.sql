-- TENANT DATABASE - SQL SERVER
IF DB_ID('tenant_db') IS NULL
    CREATE DATABASE tenant_db;
GO

USE tenant_db;
GO

-- 1. TENANTS
IF OBJECT_ID('dbo.tenants', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.tenants (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        tenant_code VARCHAR(30) NOT NULL UNIQUE,
        full_name NVARCHAR(120) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(120),
        id_card_number VARCHAR(20) NOT NULL UNIQUE,
        hometown NVARCHAR(200),
        date_of_birth DATE,
        move_in_date DATE,
        status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
        notes NVARCHAR(500),

        created_at DATETIME2 NOT NULL DEFAULT GETDATE(),

        CONSTRAINT chk_tenant_status
            CHECK (status IN ('ACTIVE', 'INACTIVE'))
    );
END
GO

-- 2. SAMPLE DATA
IF NOT EXISTS (
    SELECT 1 FROM dbo.tenants
    WHERE tenant_code = 'KT001'
)
BEGIN
    INSERT INTO dbo.tenants (
        tenant_code,
        full_name,
        phone,
        email,
        id_card_number,
        hometown,
        date_of_birth,
        move_in_date,
        status,
        notes
    )
    VALUES (
        'KT001',
        N'Nguyễn Hoàng Anh Tuấn',
        '0901111222',
        'tuan.nh@example.com',
        '079204000101',
        N'TP. Hồ Chí Minh',
        '2004-05-15',
        '2026-12-01',
        'ACTIVE',
        N'Khách thuê chính phòng P101'
    );
END
GO

IF NOT EXISTS (
    SELECT 1 FROM dbo.tenants
    WHERE tenant_code = 'KT002'
)
BEGIN
    INSERT INTO dbo.tenants (
        tenant_code,
        full_name,
        phone,
        email,
        id_card_number,
        hometown,
        date_of_birth,
        move_in_date,
        status,
        notes
    )
    VALUES (
        'KT002',
        N'Trần Minh Khoa',
        '0903333444',
        'khoa.tm@example.com',
        '079204000102',
        N'Đồng Nai',
        '2004-08-20',
        '2026-12-01',
        'ACTIVE',
        N'Khách thuê mẫu'
    );
END
GO

-- 3. CHECK DATA
SELECT * FROM dbo.tenants;
GO
