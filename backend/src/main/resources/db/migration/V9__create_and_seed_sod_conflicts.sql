-- =========================================================
-- V9 - Seed Segregation of Duties (SoD) Conflict Matrix
--
-- Uses the EXISTING database structure:
--
-- governance.business_functions
--     business_function_id
--     function_name
--     description
--     active
--
-- governance.sod_conflicts
--     sod_conflict_id
--     function_a_id
--     function_b_id
--     risk_description
--     active
--
-- Visible table must match Governance Systems.docx:
--
-- Function A
-- Must Not Combine With (Function B)
-- Risk if Combined
-- =========================================================


-- =========================================================
-- 1. CLEAR CURRENT SoD MATRIX
--
-- We are replacing development/example SoD data
-- with the exact rows from the Word document.
-- =========================================================

DELETE FROM governance.sod_conflicts;


-- =========================================================
-- 2. BUSINESS FUNCTIONS FROM THE WORD
--
-- Existing functions are reused.
-- Missing functions are created.
-- =========================================================


-- ---------------------------------------------------------
-- Batch Record Creation (Manufacturing)
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Batch Record Creation (Manufacturing)',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- Batch Record Release / QA Approval
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Batch Record Release / QA Approval',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- Inventory Adjustment Entry
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Inventory Adjustment Entry',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- Inventory Adjustment Approval
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Inventory Adjustment Approval',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- User Account Creation (Data Stewards)
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'User Account Creation (Data Stewards)',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- QA Approval of Access Requests
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'QA Approval of Access Requests',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- Quality Result Entry
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Quality Result Entry',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- ---------------------------------------------------------
-- Quality Result Release / OOS Closure
-- ---------------------------------------------------------

INSERT INTO governance.business_functions
(
    function_name,
    active
)
VALUES
(
    'Quality Result Release / OOS Closure',
    TRUE
)
ON CONFLICT (function_name)
DO UPDATE SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP;


-- =========================================================
-- 3. EXACT SoD CONFLICTS FROM THE WORD
-- =========================================================


-- =========================================================
-- ROW 1
--
-- Function A:
-- Batch Record Creation (Manufacturing)
--
-- Function B:
-- Batch Record Release / QA Approval
--
-- Risk:
-- Self-approval of cGMP batch data
-- =========================================================

INSERT INTO governance.sod_conflicts
(
    function_a_id,
    function_b_id,
    risk_description,
    active
)
SELECT
    function_a.business_function_id,
    function_b.business_function_id,
    'Self-approval of cGMP batch data',
    TRUE

FROM governance.business_functions function_a

CROSS JOIN governance.business_functions function_b

WHERE function_a.function_name =
      'Batch Record Creation (Manufacturing)'

  AND function_b.function_name =
      'Batch Record Release / QA Approval';


-- =========================================================
-- ROW 2
--
-- Function A:
-- Inventory Adjustment Entry
--
-- Function B:
-- Inventory Adjustment Approval
--
-- Risk:
-- Undetected stock manipulation
-- =========================================================

INSERT INTO governance.sod_conflicts
(
    function_a_id,
    function_b_id,
    risk_description,
    active
)
SELECT
    function_a.business_function_id,
    function_b.business_function_id,
    'Undetected stock manipulation',
    TRUE

FROM governance.business_functions function_a

CROSS JOIN governance.business_functions function_b

WHERE function_a.function_name =
      'Inventory Adjustment Entry'

  AND function_b.function_name =
      'Inventory Adjustment Approval';


-- =========================================================
-- ROW 3
--
-- Function A:
-- User Account Creation (Data Stewards)
--
-- Function B:
-- QA Approval of Access Requests
--
-- Risk:
-- Unauthorized account provisioning
-- =========================================================

INSERT INTO governance.sod_conflicts
(
    function_a_id,
    function_b_id,
    risk_description,
    active
)
SELECT
    function_a.business_function_id,
    function_b.business_function_id,
    'Unauthorized account provisioning',
    TRUE

FROM governance.business_functions function_a

CROSS JOIN governance.business_functions function_b

WHERE function_a.function_name =
      'User Account Creation (Data Stewards)'

  AND function_b.function_name =
      'QA Approval of Access Requests';


-- =========================================================
-- ROW 4
--
-- Function A:
-- Quality Result Entry
--
-- Function B:
-- Quality Result Release / OOS Closure
--
-- Risk:
-- Falsification of QC results
-- =========================================================

INSERT INTO governance.sod_conflicts
(
    function_a_id,
    function_b_id,
    risk_description,
    active
)
SELECT
    function_a.business_function_id,
    function_b.business_function_id,
    'Falsification of QC results',
    TRUE

FROM governance.business_functions function_a

CROSS JOIN governance.business_functions function_b

WHERE function_a.function_name =
      'Quality Result Entry'

  AND function_b.function_name =
      'Quality Result Release / OOS Closure';