-- =========================================================
-- V6 - Seed UARF reference data from Governance Systems
--
-- Used by the first four Live UARF fields:
--
-- System Name
-- Role Requested
-- Scope Requested
-- Environment Requested
-- =========================================================


-- =========================================================
-- 1. SYSTEM
-- Word reference: D365 ERP
-- =========================================================

INSERT INTO governance.systems
(
    system_code,
    system_name
)
SELECT
    'D365',
    'D365 ERP'
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.systems
    WHERE system_code = 'D365'
);


-- =========================================================
-- 2. ENVIRONMENTS
-- Word reference:
-- Prod
-- UAT
-- =========================================================

INSERT INTO governance.environments
(
    environment_code,
    environment_name
)
SELECT
    'PROD',
    'Prod'
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.environments
    WHERE environment_code = 'PROD'
);


INSERT INTO governance.environments
(
    environment_code,
    environment_name
)
SELECT
    'UAT',
    'UAT'
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.environments
    WHERE environment_code = 'UAT'
);


-- =========================================================
-- 3. RBAM ROLES - D365
--
-- Word reference:
-- Administrator
-- Logistics Officer
-- Accounts Payables Accountant
-- Payment Accountant
-- Chief Accountant
-- Systems Configuration Administrator
-- =========================================================

INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Administrator'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name = 'Administrator'
  );


INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Logistics Officer'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name = 'Logistics Officer'
  );


INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Accounts Payables Accountant'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name = 'Accounts Payables Accountant'
  );


INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Payment Accountant'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name = 'Payment Accountant'
  );


INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Chief Accountant'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name = 'Chief Accountant'
  );


INSERT INTO governance.roles
(
    system_id,
    role_name
)
SELECT
    s.system_id,
    'Systems Configuration Administrator'
FROM governance.systems s
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.roles r
      WHERE r.system_id = s.system_id
        AND r.role_name =
            'Systems Configuration Administrator'
  );


-- =========================================================
-- 4. SYSTEM SCOPE
--
-- Word reference:
--
-- D365 | B01  | Prod
-- D365 | BTRD | Prod
-- D365 | B04  | Prod
-- D365 | B01  | UAT
-- D365 | BTRD | UAT
-- D365 | B04  | UAT
-- =========================================================


-- B01 / PROD

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'B01',
    'B01',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'PROD'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'B01'
        AND ss.environment_id = e.environment_id
  );


-- BTRD / PROD

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'BTRD',
    'BTRD',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'PROD'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'BTRD'
        AND ss.environment_id = e.environment_id
  );


-- B04 / PROD

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'B04',
    'B04',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'PROD'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'B04'
        AND ss.environment_id = e.environment_id
  );


-- B01 / UAT

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'B01',
    'B01',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'UAT'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'B01'
        AND ss.environment_id = e.environment_id
  );


-- BTRD / UAT

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'BTRD',
    'BTRD',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'UAT'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'BTRD'
        AND ss.environment_id = e.environment_id
  );


-- B04 / UAT

INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id
)
SELECT
    s.system_id,
    'B04',
    'B04',
    e.environment_id
FROM governance.systems s
JOIN governance.environments e
    ON e.environment_code = 'UAT'
WHERE s.system_code = 'D365'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.system_scopes ss
      WHERE ss.system_id = s.system_id
        AND ss.scope_code = 'B04'
        AND ss.environment_id = e.environment_id
  );