-- =========================================================
-- V8 - Align UARF data with Governance Systems.docx
-- =========================================================


-- =========================================================
-- 1. DELETE DEVELOPMENT ACCESS REQUEST DATA
-- =========================================================

DELETE FROM governance.access_request_approvals
WHERE access_request_id IN (
    SELECT ar.access_request_id
    FROM governance.access_requests ar
    LEFT JOIN governance.systems s
        ON s.system_id = ar.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
       OR ar.request_reference = 'UARF-0001'
);


DELETE FROM governance.access_request_executions
WHERE access_request_id IN (
    SELECT ar.access_request_id
    FROM governance.access_requests ar
    LEFT JOIN governance.systems s
        ON s.system_id = ar.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
       OR ar.request_reference = 'UARF-0001'
);


DELETE FROM governance.access_request_roles
WHERE access_request_id IN (
    SELECT ar.access_request_id
    FROM governance.access_requests ar
    LEFT JOIN governance.systems s
        ON s.system_id = ar.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
       OR ar.request_reference = 'UARF-0001'
);


DELETE FROM governance.access_requests
WHERE request_reference = 'UARF-0001'
   OR system_id IN (
       SELECT system_id
       FROM governance.systems
       WHERE system_code IN ('TEST01', 'TEST02')
   );


-- =========================================================
-- 2. DELETE TEST SYSTEM DATA
-- =========================================================

DELETE FROM governance.role_conflicts
WHERE role_a_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
)
OR role_b_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.role_privileges
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.role_job_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.role_business_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.privileges
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.roles
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.system_scopes
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN ('TEST01', 'TEST02')
);


DELETE FROM governance.systems
WHERE system_code IN ('TEST01', 'TEST02');


-- =========================================================
-- 3. DELETE DEVELOPMENT DIRECTORY USER
-- =========================================================

DELETE FROM governance.user_directory
WHERE LOWER(system_username) =
      LOWER('john.smith@company.com');


-- =========================================================
-- 4. PASSWORD POLICIES FROM WORD
-- =========================================================

INSERT INTO governance.password_policies
(
    policy_code,
    policy_name,
    active
)
SELECT
    'FROM_EMAIL',
    'From Email',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.password_policies
    WHERE policy_code = 'FROM_EMAIL'
       OR policy_name = 'From Email'
);


INSERT INTO governance.password_policies
(
    policy_code,
    policy_name,
    active
)
SELECT
    'LOCAL_PASSWORD',
    'Local Password',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.password_policies
    WHERE policy_code = 'LOCAL_PASSWORD'
       OR policy_name = 'Local Password'
);


UPDATE governance.password_policies
SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP
WHERE policy_name IN (
    'From Email',
    'Local Password'
);


-- =========================================================
-- 5. CSIL PEOPLE
-- =========================================================

INSERT INTO governance.people
(
    full_name,
    active
)
SELECT
    'Jamy Lebbos',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Jamy Lebbos'
);


INSERT INTO governance.people
(
    full_name,
    active
)
SELECT
    'Wissam Ghosn',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Wissam Ghosn'
);


INSERT INTO governance.people
(
    full_name,
    active
)
SELECT
    'Anthony Maroun',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Anthony Maroun'
);


-- =========================================================
-- 6. CSIL - D365 ERP
--
-- Word:
-- D365 ERP
-- Jamy Lebbos
-- Wissam Ghosn
-- Anthony Maroun
-- 2026-01-01
-- From Email
-- Yes
-- Daily
-- =========================================================

INSERT INTO governance.systems
(
    system_code,
    system_name,
    business_owner_id,
    system_owner_id,
    data_steward_id,
    go_live_date,
    password_policy_id,
    mfa_enabled,
    backup_strategy,
    active
)
SELECT
    'D365',
    'D365 ERP',

    (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Jamy Lebbos'
        ORDER BY person_id
        LIMIT 1
    ),

    (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Wissam Ghosn'
        ORDER BY person_id
        LIMIT 1
    ),

    (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Anthony Maroun'
        ORDER BY person_id
        LIMIT 1
    ),

    DATE '2026-01-01',

    (
        SELECT password_policy_id
        FROM governance.password_policies
        WHERE policy_name = 'From Email'
        ORDER BY password_policy_id
        LIMIT 1
    ),

    TRUE,
    'Daily',
    TRUE

WHERE NOT EXISTS (
    SELECT 1
    FROM governance.systems
    WHERE system_code = 'D365'
);


UPDATE governance.systems
SET
    system_name = 'D365 ERP',

    business_owner_id = (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Jamy Lebbos'
        ORDER BY person_id
        LIMIT 1
    ),

    system_owner_id = (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Wissam Ghosn'
        ORDER BY person_id
        LIMIT 1
    ),

    data_steward_id = (
        SELECT person_id
        FROM governance.people
        WHERE full_name = 'Anthony Maroun'
        ORDER BY person_id
        LIMIT 1
    ),

    go_live_date = DATE '2026-01-01',

    password_policy_id = (
        SELECT password_policy_id
        FROM governance.password_policies
        WHERE policy_name = 'From Email'
        ORDER BY password_policy_id
        LIMIT 1
    ),

    mfa_enabled = TRUE,

    backup_strategy = 'Daily',

    active = TRUE,

    updated_at = CURRENT_TIMESTAMP

WHERE system_code = 'D365';


-- =========================================================
-- 7. ENVIRONMENTS
-- =========================================================

INSERT INTO governance.environments
(
    environment_code,
    environment_name,
    active
)
SELECT
    'PROD',
    'Prod',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.environments
    WHERE environment_code = 'PROD'
);


INSERT INTO governance.environments
(
    environment_code,
    environment_name,
    active
)
SELECT
    'UAT',
    'UAT',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.environments
    WHERE environment_code = 'UAT'
);


-- =========================================================
-- 8. EXACT SYSTEM SCOPE FROM WORD
-- =========================================================

DELETE FROM governance.system_scopes
WHERE system_id = (
    SELECT system_id
    FROM governance.systems
    WHERE system_code = 'D365'
);


INSERT INTO governance.system_scopes
(
    system_id,
    scope_code,
    scope_name,
    environment_id,
    active
)
SELECT
    s.system_id,
    data.scope_code,
    data.scope_code,
    e.environment_id,
    TRUE

FROM governance.systems s

CROSS JOIN (
    VALUES
        ('B01',  'PROD'),
        ('BTRD', 'PROD'),
        ('B04',  'PROD'),
        ('B01',  'UAT'),
        ('BTRD', 'UAT'),
        ('B04',  'UAT')
) AS data(
    scope_code,
    environment_code
)

JOIN governance.environments e
    ON e.environment_code =
       data.environment_code

WHERE s.system_code = 'D365';


-- =========================================================
-- 9. CONFLICT TEXT TABLE
-- =========================================================

CREATE TABLE IF NOT EXISTS governance.rbam_conflict_entries
(
    rbam_conflict_entry_id BIGINT
        GENERATED BY DEFAULT AS IDENTITY
        PRIMARY KEY,

    role_id BIGINT
        NOT NULL,

    conflict_with VARCHAR(200)
        NOT NULL,

    created_at TIMESTAMP WITH TIME ZONE
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_rbam_conflict_entry_role
        FOREIGN KEY (role_id)
        REFERENCES governance.roles(role_id)
        ON DELETE CASCADE,

    CONSTRAINT uq_rbam_conflict_entry
        UNIQUE (role_id, conflict_with)
);


-- =========================================================
-- 10. CLEAN EXISTING D365 RBAM
-- =========================================================

DELETE FROM governance.role_conflicts
WHERE role_a_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
)
OR role_b_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.rbam_conflict_entries
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.role_privileges
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.role_job_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.role_business_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.access_request_roles
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code = 'D365'
);


DELETE FROM governance.privileges
WHERE system_id = (
    SELECT system_id
    FROM governance.systems
    WHERE system_code = 'D365'
);


DELETE FROM governance.roles
WHERE system_id = (
    SELECT system_id
    FROM governance.systems
    WHERE system_code = 'D365'
);


-- =========================================================
-- 11. SIX RBAM ROLES FROM WORD
-- =========================================================

INSERT INTO governance.roles
(
    system_id,
    role_name,
    active
)
SELECT
    s.system_id,
    data.role_name,
    TRUE

FROM governance.systems s

CROSS JOIN (
    VALUES
        ('Administrator'),
        ('Logistics Officer'),
        ('Accounts Payables Accountant'),
        ('Payment Accountant'),
        ('Chief Accountant'),
        ('Systems Configuration Administrator')
) AS data(role_name)

WHERE s.system_code = 'D365';


-- =========================================================
-- 12. PRIVILEGES FROM WORD
-- =========================================================

INSERT INTO governance.privileges
(
    system_id,
    privilege_name,
    active
)
SELECT
    s.system_id,
    data.privilege_name,
    TRUE

FROM governance.systems s

CROSS JOIN (
    VALUES
        ('User creation'),
        ('Access assignment'),
        ('System configuration'),
        ('PO creation'),
        ('Goods receipt'),
        ('Inventory adjustment entry'),
        ('Vendor invoice entry'),
        ('Payment request creation'),
        ('AP ledger posting')
) AS data(privilege_name)

WHERE s.system_code = 'D365';


-- Administrator

INSERT INTO governance.role_privileges
(
    role_id,
    privilege_id
)
SELECT
    r.role_id,
    p.privilege_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.privileges p
    ON p.system_id = s.system_id
WHERE s.system_code = 'D365'
AND r.role_name = 'Administrator'
AND p.privilege_name IN (
    'User creation',
    'Access assignment',
    'System configuration'
);


-- Logistics Officer

INSERT INTO governance.role_privileges
(
    role_id,
    privilege_id
)
SELECT
    r.role_id,
    p.privilege_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.privileges p
    ON p.system_id = s.system_id
WHERE s.system_code = 'D365'
AND r.role_name = 'Logistics Officer'
AND p.privilege_name IN (
    'PO creation',
    'Goods receipt',
    'Inventory adjustment entry'
);


-- Accounts Payables Accountant

INSERT INTO governance.role_privileges
(
    role_id,
    privilege_id
)
SELECT
    r.role_id,
    p.privilege_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.privileges p
    ON p.system_id = s.system_id
WHERE s.system_code = 'D365'
AND r.role_name =
    'Accounts Payables Accountant'
AND p.privilege_name IN (
    'Vendor invoice entry',
    'Payment request creation',
    'AP ledger posting'
);


-- =========================================================
-- 13. JOB FUNCTIONS FROM WORD
-- =========================================================

INSERT INTO governance.job_functions
(
    job_function_name,
    active
)
SELECT
    data.job_function_name,
    TRUE
FROM (
    VALUES
        ('System Owner'),
        ('Logistics Officer'),
        ('Warehouse Officer'),
        ('Accounts Payable Accountant')
) AS data(job_function_name)
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.job_functions jf
    WHERE LOWER(jf.job_function_name) =
          LOWER(data.job_function_name)
);


-- Administrator → System Owner

INSERT INTO governance.role_job_functions
(
    role_id,
    job_function_id
)
SELECT
    r.role_id,
    jf.job_function_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.job_functions jf
    ON jf.job_function_name =
       'System Owner'
WHERE s.system_code = 'D365'
AND r.role_name = 'Administrator';


-- Logistics Officer

INSERT INTO governance.role_job_functions
(
    role_id,
    job_function_id
)
SELECT
    r.role_id,
    jf.job_function_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.job_functions jf
    ON jf.job_function_name IN (
        'Logistics Officer',
        'Warehouse Officer'
    )
WHERE s.system_code = 'D365'
AND r.role_name = 'Logistics Officer';


-- Accounts Payables Accountant

INSERT INTO governance.role_job_functions
(
    role_id,
    job_function_id
)
SELECT
    r.role_id,
    jf.job_function_id
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
JOIN governance.job_functions jf
    ON jf.job_function_name =
       'Accounts Payable Accountant'
WHERE s.system_code = 'D365'
AND r.role_name =
    'Accounts Payables Accountant';


-- =========================================================
-- 14. CONFLICTS WITH FROM WORD
-- =========================================================

-- Administrator

INSERT INTO governance.rbam_conflict_entries
(
    role_id,
    conflict_with
)
SELECT
    r.role_id,
    'All operational roles'
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
WHERE s.system_code = 'D365'
AND r.role_name = 'Administrator';


-- Logistics Officer

INSERT INTO governance.rbam_conflict_entries
(
    role_id,
    conflict_with
)
SELECT
    r.role_id,
    'Inventory Adjustment Approver'
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
WHERE s.system_code = 'D365'
AND r.role_name = 'Logistics Officer';


INSERT INTO governance.rbam_conflict_entries
(
    role_id,
    conflict_with
)
SELECT
    r.role_id,
    'AP Accountant'
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
WHERE s.system_code = 'D365'
AND r.role_name = 'Logistics Officer';


-- Accounts Payables Accountant

INSERT INTO governance.rbam_conflict_entries
(
    role_id,
    conflict_with
)
SELECT
    r.role_id,
    'Payment Accountant'
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
WHERE s.system_code = 'D365'
AND r.role_name =
    'Accounts Payables Accountant';


INSERT INTO governance.rbam_conflict_entries
(
    role_id,
    conflict_with
)
SELECT
    r.role_id,
    'Chief Accountant'
FROM governance.roles r
JOIN governance.systems s
    ON s.system_id = r.system_id
WHERE s.system_code = 'D365'
AND r.role_name =
    'Accounts Payables Accountant';