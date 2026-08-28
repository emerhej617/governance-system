package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;


@Service
public class RbamService {

    private final JdbcTemplate jdbcTemplate;


    public RbamService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate =
                jdbcTemplate;
    }


    // =====================================================
    // GET ALL ACTIVE D365 RBAM ROLES
    // =====================================================

    public List<Map<String, Object>>
    getAllRoles() {

        return jdbcTemplate.queryForList("""
                SELECT
                    r.role_id AS "roleId",

                    r.role_name AS "roleName",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                p.privilege_name,
                                ', '
                                ORDER BY rp.created_at
                            )
                            FROM governance.role_privileges rp
                            JOIN governance.privileges p
                                ON p.privilege_id =
                                   rp.privilege_id
                            WHERE rp.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "privileges",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                jf.job_function_name,
                                ', '
                                ORDER BY rjf.created_at
                            )
                            FROM governance.role_job_functions rjf
                            JOIN governance.job_functions jf
                                ON jf.job_function_id =
                                   rjf.job_function_id
                            WHERE rjf.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "targetJobFunctions",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                c.conflict_with,
                                ', '
                                ORDER BY
                                    c.rbam_conflict_entry_id
                            )
                            FROM governance.rbam_conflict_entries c
                            WHERE c.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "conflictsWith"

                FROM governance.roles r

                JOIN governance.systems s
                    ON s.system_id =
                       r.system_id

                WHERE s.system_code = 'D365'
                  AND r.active = TRUE

                ORDER BY
                    CASE r.role_name
                        WHEN 'Administrator'
                            THEN 1

                        WHEN 'Logistics Officer'
                            THEN 2

                        WHEN 'Accounts Payables Accountant'
                            THEN 3

                        WHEN 'Payment Accountant'
                            THEN 4

                        WHEN 'Chief Accountant'
                            THEN 5

                        WHEN 'Systems Configuration Administrator'
                            THEN 6

                        ELSE 100
                    END,
                    r.role_name
                """);
    }


    // =====================================================
    // GET ONE ACTIVE D365 ROLE
    // =====================================================

    public Map<String, Object>
    getRoleById(
            Long roleId
    ) {

        return jdbcTemplate.queryForMap("""
                SELECT
                    r.role_id AS "roleId",

                    r.role_name AS "roleName",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                p.privilege_name,
                                ', '
                                ORDER BY rp.created_at
                            )
                            FROM governance.role_privileges rp
                            JOIN governance.privileges p
                                ON p.privilege_id =
                                   rp.privilege_id
                            WHERE rp.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "privileges",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                jf.job_function_name,
                                ', '
                                ORDER BY rjf.created_at
                            )
                            FROM governance.role_job_functions rjf
                            JOIN governance.job_functions jf
                                ON jf.job_function_id =
                                   rjf.job_function_id
                            WHERE rjf.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "targetJobFunctions",

                    COALESCE(
                        (
                            SELECT STRING_AGG(
                                c.conflict_with,
                                ', '
                                ORDER BY
                                    c.rbam_conflict_entry_id
                            )
                            FROM governance.rbam_conflict_entries c
                            WHERE c.role_id =
                                  r.role_id
                        ),
                        ''
                    ) AS "conflictsWith"

                FROM governance.roles r

                JOIN governance.systems s
                    ON s.system_id =
                       r.system_id

                WHERE r.role_id = ?
                  AND s.system_code = 'D365'
                  AND r.active = TRUE
                """,
                roleId
        );
    }


    // =====================================================
    // CREATE ROLE
    // =====================================================

    @Transactional
    public Long createRole(
            String roleName,
            List<String> privilegeNames,
            List<String> jobFunctionNames,
            List<String> conflictNames
    ) {

        Long systemId =
                getD365SystemId();


        Long roleId =
                jdbcTemplate.queryForObject("""
                        INSERT INTO governance.roles
                        (
                            system_id,
                            role_name,
                            active
                        )
                        VALUES
                        (
                            ?,
                            ?,
                            TRUE
                        )
                        RETURNING role_id
                        """,
                        Long.class,
                        systemId,
                        roleName.trim()
                );


        for (
                String privilegeName :
                cleanNames(
                        privilegeNames
                )
        ) {

            Long privilegeId =
                    getOrCreatePrivilege(
                            systemId,
                            privilegeName
                    );


            jdbcTemplate.update("""
                    INSERT INTO governance.role_privileges
                    (
                        role_id,
                        privilege_id
                    )
                    VALUES
                    (
                        ?,
                        ?
                    )
                    """,
                    roleId,
                    privilegeId
            );
        }


        for (
                String jobFunctionName :
                cleanNames(
                        jobFunctionNames
                )
        ) {

            Long jobFunctionId =
                    getOrCreateJobFunction(
                            jobFunctionName
                    );


            jdbcTemplate.update("""
                    INSERT INTO governance.role_job_functions
                    (
                        role_id,
                        job_function_id
                    )
                    VALUES
                    (
                        ?,
                        ?
                    )
                    """,
                    roleId,
                    jobFunctionId
            );
        }


        for (
                String conflictName :
                cleanNames(
                        conflictNames
                )
        ) {

            jdbcTemplate.update("""
                    INSERT INTO governance.rbam_conflict_entries
                    (
                        role_id,
                        conflict_with
                    )
                    VALUES
                    (
                        ?,
                        ?
                    )
                    """,
                    roleId,
                    conflictName
            );
        }


        return roleId;
    }


    // =====================================================
    // REMOVE ROLE
    //
    // We intentionally deactivate instead of physically
    // deleting because RBAM roles can be referenced by
    // governance records.
    // =====================================================

    @Transactional
    public void removeRole(
            Long roleId
    ) {

        int updated =
                jdbcTemplate.update("""
                        UPDATE governance.roles r

                        SET active = FALSE

                        WHERE r.role_id = ?

                          AND r.active = TRUE

                          AND EXISTS
                          (
                              SELECT 1

                              FROM governance.systems s

                              WHERE s.system_id =
                                    r.system_id

                                AND s.system_code =
                                    'D365'
                          )
                        """,
                        roleId
                );


        if (updated == 0) {

            throw new IllegalArgumentException(
                    "RBAM role not found."
            );
        }
    }


    // =====================================================
    // ACTIVE D365 ROLE OPTIONS
    // =====================================================

    public List<Map<String, Object>>
    getActiveD365Roles() {

        return jdbcTemplate.queryForList("""
                SELECT
                    r.role_id AS "id",
                    r.role_name AS "name"

                FROM governance.roles r

                JOIN governance.systems s
                    ON s.system_id =
                       r.system_id

                WHERE s.system_code = 'D365'
                  AND r.active = TRUE

                ORDER BY r.role_name
                """);
    }


    // =====================================================
    // D365 SYSTEM
    // =====================================================

    private Long getD365SystemId() {

        return jdbcTemplate.queryForObject("""
                SELECT system_id

                FROM governance.systems

                WHERE system_code = 'D365'

                LIMIT 1
                """,
                Long.class
        );
    }


    // =====================================================
    // PRIVILEGE
    // =====================================================

    private Long getOrCreatePrivilege(
            Long systemId,
            String privilegeName
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT privilege_id

                        FROM governance.privileges

                        WHERE system_id = ?

                          AND LOWER( privilege_name )
                              = LOWER( ? )

                        LIMIT 1
                        """,
                        Long.class,
                        systemId,
                        privilegeName
                );


        if (
                !existing.isEmpty()
        ) {

            return existing.get(
                    0
            );
        }


        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.privileges
                (
                    system_id,
                    privilege_name,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    TRUE
                )
                RETURNING privilege_id
                """,
                Long.class,
                systemId,
                privilegeName
        );
    }


    // =====================================================
    // JOB FUNCTION
    // =====================================================

    private Long getOrCreateJobFunction(
            String jobFunctionName
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT job_function_id

                        FROM governance.job_functions

                        WHERE LOWER(
                            job_function_name
                        ) = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        jobFunctionName
                );


        if (
                !existing.isEmpty()
        ) {

            return existing.get(
                    0
            );
        }


        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.job_functions
                (
                    job_function_name,
                    active
                )
                VALUES
                (
                    ?,
                    TRUE
                )
                RETURNING job_function_id
                """,
                Long.class,
                jobFunctionName
        );
    }


    // =====================================================
    // CLEAN NAMES
    // =====================================================

    private List<String> cleanNames(
            List<String> values
    ) {

        if (
                values == null
        ) {

            return new ArrayList<>();
        }


        Set<String> cleaned =
                new LinkedHashSet<>();


        for (
                String value :
                values
        ) {

            if (
                    value != null &&
                    !value.trim().isEmpty()
            ) {

                cleaned.add(
                        value.trim()
                );
            }
        }


        return new ArrayList<>(
                cleaned
        );
    }
}