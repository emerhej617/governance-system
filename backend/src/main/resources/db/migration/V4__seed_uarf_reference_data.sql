-- =========================================================
-- V4 - Seed UARF controlled reference data
-- =========================================================


-- =========================================================
-- REQUEST TYPES
-- =========================================================

INSERT INTO governance.request_types
(
    request_type_code,
    request_type_name
)
VALUES
    ('ADD_USER', 'Add User'),
    ('ADD_ROLE', 'Add Role'),
    ('REMOVE_ROLE', 'Remove Role'),
    ('REMOVE_USER', 'Remove User');


-- =========================================================
-- USER TYPES
-- =========================================================

INSERT INTO governance.user_types
(
    user_type_code,
    user_type_name
)
VALUES
    ('INTERNAL', 'Internal'),
    ('EXTERNAL', 'External');


-- =========================================================
-- ACCESS TYPES
-- =========================================================

INSERT INTO governance.access_types
(
    access_type_code,
    access_type_name
)
VALUES
    ('PERMANENT', 'Permanent'),
    ('TEMPORARY', 'Temporary');