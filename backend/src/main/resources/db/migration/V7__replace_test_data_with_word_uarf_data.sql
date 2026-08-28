-- =========================================================
-- V7 - Replace temporary test data with real UARF data
--      from Governance Systems.docx
--
-- This migration:
--   1. Removes temporary development/test records
--   2. Creates the real D365 CSIL record
--   3. Creates the real RBAM roles
--   4. Creates RBAM privileges
--   5. Creates target job functions
--   6. Creates RBAM conflicts
--   7. Ensures Prod / UAT environments exist
--   8. Ensures D365 scopes exist
--   9. Ensures password policies exist
-- =========================================================


-- =========================================================
-- PART 1
-- DELETE TEMPORARY ACCESS REQUEST DATA
-- =========================================================

DELETE FROM governance.access_request_roles
WHERE access_request_id IN (
    SELECT ar.access_request_id
    FROM governance.access_requests ar
    JOIN governance.systems s
        ON s.system_id = ar.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.access_request_roles
WHERE access_request_id IN (
    SELECT access_request_id
    FROM governance.access_requests
    WHERE request_reference = 'UARF-0001'
);


DELETE FROM governance.access_requests
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN (
        'TEST01',
        'TEST02'
    )
)
OR request_reference = 'UARF-0001';


-- =========================================================
-- PART 2
-- DELETE RBAM RELATIONSHIPS FOR TEST SYSTEMS
-- =========================================================

DELETE FROM governance.role_conflicts
WHERE role_a_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
)
OR role_b_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.role_privileges
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.role_job_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.role_business_functions
WHERE role_id IN (
    SELECT r.role_id
    FROM governance.roles r
    JOIN governance.systems s
        ON s.system_id = r.system_id
    WHERE s.system_code IN (
        'TEST01',
        'TEST02'
    )
);


-- =========================================================
-- PART 3
-- DELETE TEST SYSTEM REFERENCE DATA
-- =========================================================

DELETE FROM governance.system_scopes
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.privileges
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.roles
WHERE system_id IN (
    SELECT system_id
    FROM governance.systems
    WHERE system_code IN (
        'TEST01',
        'TEST02'
    )
);


DELETE FROM governance.systems
WHERE system_code IN (
    'TEST01',
    'TEST02'
);


-- =========================================================
-- PART 4
-- DELETE TEMPORARY USER DIRECTORY TEST RECORD
-- =========================================================

DELETE FROM governance.user_directory
WHERE LOWER(system_username) =
      LOWER('john.smith@company.com');


-- =========================================================
-- PART 5
-- DELETE TEMPORARY DEVELOPMENT REQUESTER
--
-- Only remove it if nothing still references it.
-- =========================================================

DELETE FROM governance.people p
WHERE p.full_name = 'Development Requester'
  AND NOT EXISTS (
      SELECT 1
      FROM governance.access_requests ar
      WHERE ar.requester_id = p.person_id
  )
  AND NOT EXISTS (
      SELECT 1
      FROM governance.systems s
      WHERE s.business_owner_id = p.person_id
         OR s.system_owner_id = p.person_id
         OR s.data_steward_id = p.person_id
  );


-- =========================================================
-- PART 6
-- PASSWORD POLICIES
--
-- Word:
--   From Email
--   Local Password
-- =========================================================

INSERT INTO governance.password_policies
(
    policy_code,
    policy_name,
    description,
    active
)
SELECT
    'FROM_EMAIL',
    'From Email',
    'Password credentials provided through email.',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.password_policies
    WHERE policy_name = 'From Email'
);


INSERT INTO governance.password_policies
(
    policy_code,
    policy_name,
    description,
    active
)
SELECT
    'LOCAL_PASSWORD',
    'Local Password',
    'Password managed locally by the system.',
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.password_policies
    WHERE policy_name = 'Local Password'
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
-- PART 7
-- CSIL PEOPLE
--
-- Word:
--   Business Owner : Jamy Lebbos
--   System Owner   : Wissam Ghosn
--   Data Steward   : Anthony Maroun
--
-- The Word does not provide emails/job titles,
-- so those fields remain NULL.
-- =========================================================

INSERT INTO governance.people
(
    full_name,
    email,
    job_title,
    department_id,
    active
)
SELECT
    'Jamy Lebbos',
    NULL,
    NULL,
    NULL,
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Jamy Lebbos'
);


INSERT INTO governance.people
(
    full_name,
    email,
    job_title,
    department_id,
    active
)
SELECT
    'Wissam Ghosn',
    NULL,
    NULL,
    NULL,
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Wissam Ghosn'
);


INSERT INTO governance.people
(
    full_name,
    email,
    job_title,
    department_id,
    active
)
SELECT
    'Anthony Maroun',
    NULL,
    NULL,
    NULL,
    TRUE
WHERE NOT EXISTS (
    SELECT 1
    FROM governance.people
    WHERE full_name = 'Anthony Maroun'
);


UPDATE governance.people
SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP
WHERE full_name IN (
    'Jamy Lebbos',
    'Wissam Ghosn',
    'Anthony Maroun'
);


-- =========================================================
-- PART 8
-- CSIL - D365 ERP
--
-- Word:
--
-- System          : D365 ERP
-- Business Owner  : Jamy Lebbos
-- System Owner    : Wissam Ghosn
-- Data Steward    : Anthony Maroun
-- Go Live         : 2026-01-01
-- Password Policy : From Email
-- MFA             : Yes
-- Backup          : Daily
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
       OR system_name = 'D365 ERP'
);


UPDATE governance.systems
SET
    system_code = 'D365',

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

WHERE system_code = 'D365'
   OR system_name = 'D365 ERP';


-- =========================================================
-- PART 9
-- ENVIRONMENTS
--
-- Word:
--   Prod
--   UAT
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


UPDATE governance.environments
SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP
WHERE environment_code IN (
    'PROD',
    'UAT'
);


-- =========================================================
-- PART 10
-- SYSTEM SCOPE
--
-- Word:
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'B01',
    'B01',
    e.environment_id,
    TRUE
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'BTRD',
    'BTRD',
    e.environment_id,
    TRUE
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'B04',
    'B04',
    e.environment_id,
    TRUE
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'B01',
    'B01',
    e.environment_id,
    TRUE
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'BTRD',
    'BTRD',
    e.environment_id,
    TRUE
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
    environment_id,
    active
)
SELECT
    s.system_id,
    'B04',
    'B04',
    e.environment_id,
    TRUE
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


-- =========================================================
-- PART 11
-- RBAM ACTIVE ROLES
--
-- Word:
--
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
    role_name,
    active
)
SELECT
    s.system_id,
    role_data.role_name,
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
) AS role_data(role_name)

WHERE s.system_code = 'D365'

AND NOT EXISTS (
    SELECT 1
    FROM governance.roles r
    WHERE r.system_id = s.system_id
      AND r.role_name = role_data.role_name
);


UPDATE governance.roles
SET
    active = TRUE,
    updated_at = CURRENT_TIMESTAMP
WHERE system_id = (
    SELECT system_id
    FROM governance.systems
    WHERE system_code = 'D365'
)
AND role_name IN (
    'Administrator',
    'Logistics Officer',
    'Accounts Payables Accountant',
    'Payment Accountant',
    'Chief Accountant',
    'Systems Configuration Administrator'
);


-- =========================================================
-- PART 12
-- RBAM CONFLICT REFERENCE ROLES
--
-- These names occur in the Word "Conflicts With" column
-- but are not selectable UARF roles.
--
-- active = FALSE prevents them from appearing in the
-- Live UARF Role Requested dropdown.
-- =========================================================

INSERT INTO governance.roles
(
    system_id,
    role_name,
    description,
    active
)
SELECT
    s.system_id,
    role_data.role_name,
    'RBAM conflict reference only',
    FALSE
FROM governance.systems s
CROSS JOIN (
    VALUES
        ('All operational roles'),
        ('Inventory Adjustment Approver'),
        ('AP Accountant')
) AS role_data(role_name)

WHERE s.system_code = 'D365'

AND NOT EXISTS (
    SELECT 1
    FROM governance.roles r
    WHERE r.system_id = s.system_id
      AND r.role_name = role_data.role_name
);


-- =========================================================
-- PART 13
-- RBAM PRIVILEGES
-- =========================================================

INSERT INTO governance.privileges
(
    system_id,
    privilege_name,
    active
)
SELECT
    s.system_id,
    privilege_data.privilege_name,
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

) AS privilege_data(privilege_name)

WHERE s.system_code = 'D365'

AND NOT EXISTS (
    SELECT 1
    FROM governance.privileges p
    WHERE p.system_id = s.system_id
      AND LOWER(p.privilege_name) =
          LOWER(privilege_data.privilege_name)
);


-- =========================================================
-- PART 14
-- ADMINISTRATOR PRIVILEGES
-- =========================================================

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
  )

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_privileges rp
      WHERE rp.role_id = r.role_id
        AND rp.privilege_id = p.privilege_id
  );


-- =========================================================
-- PART 15
-- LOGISTICS OFFICER PRIVILEGES
-- =========================================================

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
  )

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_privileges rp
      WHERE rp.role_id = r.role_id
        AND rp.privilege_id = p.privilege_id
  );


-- =========================================================
-- PART 16
-- ACCOUNTS PAYABLES ACCOUNTANT PRIVILEGES
-- =========================================================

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
  )

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_privileges rp
      WHERE rp.role_id = r.role_id
        AND rp.privilege_id = p.privilege_id
  );


-- =========================================================
-- PART 17
-- TARGET JOB FUNCTIONS
--
-- Word:
--
-- Administrator
--   → System Owner
--
-- Logistics Officer
--   → Logistics Officer
--   → Warehouse Officer
--
-- Accounts Payables Accountant
--   → Accounts Payable Accountant
-- =========================================================

INSERT INTO governance.job_functions
(
    job_function_name,
    active
)
SELECT
    job_data.job_function_name,
    TRUE

FROM (
    VALUES
        ('System Owner'),
        ('Logistics Officer'),
        ('Warehouse Officer'),
        ('Accounts Payable Accountant')
) AS job_data(job_function_name)

WHERE NOT EXISTS (
    SELECT 1
    FROM governance.job_functions jf
    WHERE LOWER(jf.job_function_name) =
          LOWER(job_data.job_function_name)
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
    ON jf.job_function_name = 'System Owner'

WHERE s.system_code = 'D365'
  AND r.role_name = 'Administrator'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_job_functions rjf
      WHERE rjf.role_id = r.role_id
        AND rjf.job_function_id = jf.job_function_id
  );


-- Logistics Officer → Logistics Officer / Warehouse Officer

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
  AND r.role_name = 'Logistics Officer'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_job_functions rjf
      WHERE rjf.role_id = r.role_id
        AND rjf.job_function_id = jf.job_function_id
  );


-- Accounts Payables Accountant
-- → Accounts Payable Accountant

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
      'Accounts Payables Accountant'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_job_functions rjf
      WHERE rjf.role_id = r.role_id
        AND rjf.job_function_id = jf.job_function_id
  );


-- =========================================================
-- PART 18
-- RBAM ROLE CONFLICTS
-- =========================================================


-- Administrator → All operational roles

INSERT INTO governance.role_conflicts
(
    role_a_id,
    role_b_id,
    conflict_reason,
    active
)
SELECT
    role_a.role_id,
    role_b.role_id,
    'All operational roles',
    TRUE

FROM governance.roles role_a

JOIN governance.systems s
    ON s.system_id = role_a.system_id

JOIN governance.roles role_b
    ON role_b.system_id = s.system_id
   AND role_b.role_name =
       'All operational roles'

WHERE s.system_code = 'D365'
  AND role_a.role_name = 'Administrator'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_conflicts rc
      WHERE (
          rc.role_a_id = role_a.role_id
          AND rc.role_b_id = role_b.role_id
      )
      OR (
          rc.role_a_id = role_b.role_id
          AND rc.role_b_id = role_a.role_id
      )
  );


-- Logistics Officer
-- → Inventory Adjustment Approver

INSERT INTO governance.role_conflicts
(
    role_a_id,
    role_b_id,
    conflict_reason,
    active
)
SELECT
    role_a.role_id,
    role_b.role_id,
    'Inventory Adjustment Approver',
    TRUE

FROM governance.roles role_a

JOIN governance.systems s
    ON s.system_id = role_a.system_id

JOIN governance.roles role_b
    ON role_b.system_id = s.system_id
   AND role_b.role_name =
       'Inventory Adjustment Approver'

WHERE s.system_code = 'D365'
  AND role_a.role_name =
      'Logistics Officer'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_conflicts rc
      WHERE (
          rc.role_a_id = role_a.role_id
          AND rc.role_b_id = role_b.role_id
      )
      OR (
          rc.role_a_id = role_b.role_id
          AND rc.role_b_id = role_a.role_id
      )
  );


-- Logistics Officer → AP Accountant

INSERT INTO governance.role_conflicts
(
    role_a_id,
    role_b_id,
    conflict_reason,
    active
)
SELECT
    role_a.role_id,
    role_b.role_id,
    'AP Accountant',
    TRUE

FROM governance.roles role_a

JOIN governance.systems s
    ON s.system_id = role_a.system_id

JOIN governance.roles role_b
    ON role_b.system_id = s.system_id
   AND role_b.role_name =
       'AP Accountant'

WHERE s.system_code = 'D365'
  AND role_a.role_name =
      'Logistics Officer'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_conflicts rc
      WHERE (
          rc.role_a_id = role_a.role_id
          AND rc.role_b_id = role_b.role_id
      )
      OR (
          rc.role_a_id = role_b.role_id
          AND rc.role_b_id = role_a.role_id
      )
  );


-- Accounts Payables Accountant
-- → Payment Accountant

INSERT INTO governance.role_conflicts
(
    role_a_id,
    role_b_id,
    conflict_reason,
    active
)
SELECT
    role_a.role_id,
    role_b.role_id,
    'Payment Accountant',
    TRUE

FROM governance.roles role_a

JOIN governance.systems s
    ON s.system_id = role_a.system_id

JOIN governance.roles role_b
    ON role_b.system_id = s.system_id
   AND role_b.role_name =
       'Payment Accountant'

WHERE s.system_code = 'D365'

  AND role_a.role_name =
      'Accounts Payables Accountant'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_conflicts rc
      WHERE (
          rc.role_a_id = role_a.role_id
          AND rc.role_b_id = role_b.role_id
      )
      OR (
          rc.role_a_id = role_b.role_id
          AND rc.role_b_id = role_a.role_id
      )
  );


-- Accounts Payables Accountant
-- → Chief Accountant

INSERT INTO governance.role_conflicts
(
    role_a_id,
    role_b_id,
    conflict_reason,
    active
)
SELECT
    role_a.role_id,
    role_b.role_id,
    'Chief Accountant',
    TRUE

FROM governance.roles role_a

JOIN governance.systems s
    ON s.system_id = role_a.system_id

JOIN governance.roles role_b
    ON role_b.system_id = s.system_id
   AND role_b.role_name =
       'Chief Accountant'

WHERE s.system_code = 'D365'

  AND role_a.role_name =
      'Accounts Payables Accountant'

  AND NOT EXISTS (
      SELECT 1
      FROM governance.role_conflicts rc
      WHERE (
          rc.role_a_id = role_a.role_id
          AND rc.role_b_id = role_b.role_id
      )
      OR (
          rc.role_a_id = role_b.role_id
          AND rc.role_b_id = role_a.role_id
      )
  );