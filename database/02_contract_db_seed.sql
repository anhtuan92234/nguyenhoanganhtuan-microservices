-- CONTRACT DATABASE - SQL SERVER
IF DB_ID('contract_db') IS NULL
    CREATE DATABASE contract_db;
GO

USE contract_db;
GO

-- 1. CONTRACTS
IF OBJECT_ID('dbo.contracts', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.contracts (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        contract_code VARCHAR(50) NOT NULL UNIQUE,
        room_id BIGINT NOT NULL,
        primary_tenant_id BIGINT NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        monthly_rent DECIMAL(15,2) NOT NULL,
        deposit_amount DECIMAL(15,2) NOT NULL,
        total_amount DECIMAL(15,2),
        status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
        notes NVARCHAR(500),
        expiry_reminder_sent BIT NOT NULL DEFAULT 0,

        CONSTRAINT chk_contract_dates
            CHECK (end_date > start_date),

        CONSTRAINT chk_contract_amounts
            CHECK (
                monthly_rent > 0
                AND deposit_amount >= 0
                AND (total_amount IS NULL OR total_amount >= 0)
            )
    );
END
GO

-- 1b. VA BANG CU: them cot expiry_reminder_sent neu bang da ton tai tu truoc
IF COL_LENGTH('dbo.contracts', 'expiry_reminder_sent') IS NULL
BEGIN
    ALTER TABLE dbo.contracts
    ADD expiry_reminder_sent BIT NOT NULL
        CONSTRAINT DF_contracts_expiry_reminder_sent DEFAULT 0;
END
GO

-- 2. CONTRACT EXTENSIONS
IF OBJECT_ID('dbo.contract_extensions', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.contract_extensions (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        contract_id BIGINT NOT NULL,
        new_end_date DATE NOT NULL,
        new_monthly_rent DECIMAL(15,2) NOT NULL,
        extended_date DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
        reason NVARCHAR(300),

        CONSTRAINT fk_contract_extensions_contract
            FOREIGN KEY (contract_id)
            REFERENCES dbo.contracts(id),

        CONSTRAINT chk_extension_rent
            CHECK (new_monthly_rent > 0)
    );
END
GO

-- 3. SAMPLE CONTRACT
IF NOT EXISTS (
    SELECT 1 FROM dbo.contracts
    WHERE contract_code = 'HD001'
)
BEGIN
    INSERT INTO dbo.contracts (
        contract_code,
        room_id,
        primary_tenant_id,
        start_date,
        end_date,
        monthly_rent,
        deposit_amount,
        total_amount,
        status,
        notes
    )
    VALUES ('HD001',1,1,'2026-12-01','2027-11-30',2500000,2500000,5000000,'ACTIVE',N'Hợp đồng mẫu phòng P101');
END
GO

-- 4. CHECK DATA
SELECT * FROM dbo.contracts;

SELECT * FROM dbo.contract_extensions;
GO