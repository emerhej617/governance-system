package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;


@Service
public class SystemScopeService {

    private final JdbcTemplate jdbcTemplate;


    public SystemScopeService(
            JdbcTemplate jdbcTemplate
    ) {

        this.jdbcTemplate =
                jdbcTemplate;
    }


    // =====================================================
    // GET SYSTEM SCOPE TABLE
    //
    // Visible columns:
    // System
    // Scope
    // Environment
    // =====================================================

    public List<Map<String, Object>>
    getAllScopes() {

        return jdbcTemplate.queryForList("""
                SELECT
                    ss.system_scope_id
                        AS "systemScopeId",

                    s.system_id
                        AS "systemId",

                    s.system_code
                        AS "systemCode",

                    s.system_name
                        AS "systemName",

                    ss.scope_code
                        AS "scope",

                    e.environment_id
                        AS "environmentId",

                    e.environment_name
                        AS "environment"

                FROM governance.system_scopes ss

                JOIN governance.systems s
                    ON s.system_id =
                       ss.system_id

                JOIN governance.environments e
                    ON e.environment_id =
                       ss.environment_id

                WHERE ss.active = TRUE
                  AND s.active = TRUE
                  AND e.active = TRUE

                ORDER BY
                    s.system_code,

                    CASE e.environment_code
                        WHEN 'PROD' THEN 1
                        WHEN 'UAT' THEN 2
                        ELSE 100
                    END,

                    CASE ss.scope_code
                        WHEN 'B01' THEN 1
                        WHEN 'BTRD' THEN 2
                        WHEN 'B04' THEN 3
                        ELSE 100
                    END,

                    ss.scope_code
                """);
    }


    // =====================================================
    // SYSTEM OPTIONS
    // =====================================================

    public List<Map<String, Object>>
    getSystems() {

        return jdbcTemplate.queryForList("""
                SELECT
                    system_id AS "id",
                    system_code AS "code",
                    system_name AS "name"

                FROM governance.systems

                WHERE active = TRUE

                ORDER BY system_name
                """);
    }


    // =====================================================
    // ENVIRONMENT OPTIONS
    // =====================================================

    public List<Map<String, Object>>
    getEnvironments() {

        return jdbcTemplate.queryForList("""
                SELECT
                    environment_id AS "id",
                    environment_code AS "code",
                    environment_name AS "name"

                FROM governance.environments

                WHERE active = TRUE

                ORDER BY
                    CASE environment_code
                        WHEN 'PROD' THEN 1
                        WHEN 'UAT' THEN 2
                        ELSE 100
                    END,
                    environment_name
                """);
    }


    // =====================================================
    // CREATE SCOPE
    // =====================================================

    @Transactional
    public Long createScope(
            Long systemId,
            String scopeCode,
            Long environmentId
    ) {

        if (
                systemId == null
        ) {

            throw new IllegalArgumentException(
                    "System is required"
            );
        }


        if (
                scopeCode == null ||
                scopeCode.isBlank()
        ) {

            throw new IllegalArgumentException(
                    "Scope is required"
            );
        }


        if (
                environmentId == null
        ) {

            throw new IllegalArgumentException(
                    "Environment is required"
            );
        }


        String cleanScope =
                scopeCode.trim();


        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT
                            system_scope_id

                        FROM governance.system_scopes

                        WHERE system_id = ?

                          AND LOWER(scope_code)
                              = LOWER(?)

                          AND environment_id = ?

                        LIMIT 1
                        """,
                        Long.class,
                        systemId,
                        cleanScope,
                        environmentId
                );


        if (
                !existing.isEmpty()
        ) {

            Long existingId =
                    existing.get(0);


            jdbcTemplate.update("""
                    UPDATE governance.system_scopes

                    SET
                        scope_name = ?,
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE system_scope_id = ?
                    """,
                    cleanScope,
                    existingId
            );


            return existingId;
        }


        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.system_scopes
                (
                    system_id,
                    scope_code,
                    scope_name,
                    environment_id,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    TRUE
                )

                RETURNING system_scope_id
                """,
                Long.class,
                systemId,
                cleanScope,
                cleanScope,
                environmentId
        );
    }


    // =====================================================
    // GET ONE
    // =====================================================

    public Map<String, Object>
    getScopeById(
            Long systemScopeId
    ) {

        return jdbcTemplate.queryForMap("""
                SELECT
                    ss.system_scope_id
                        AS "systemScopeId",

                    s.system_id
                        AS "systemId",

                    s.system_code
                        AS "systemCode",

                    s.system_name
                        AS "systemName",

                    ss.scope_code
                        AS "scope",

                    e.environment_id
                        AS "environmentId",

                    e.environment_name
                        AS "environment"

                FROM governance.system_scopes ss

                JOIN governance.systems s
                    ON s.system_id =
                       ss.system_id

                JOIN governance.environments e
                    ON e.environment_id =
                       ss.environment_id

                WHERE ss.system_scope_id = ?
                  AND ss.active = TRUE
                """,
                systemScopeId
        );
    }


    // =====================================================
    // REMOVE
    //
    // Soft remove so the existing scope can be restored
    // later without creating a duplicate.
    // =====================================================

    @Transactional
    public void removeScope(
            Long systemScopeId
    ) {

        int updated =
                jdbcTemplate.update("""
                        UPDATE governance.system_scopes

                        SET
                            active = FALSE,
                            updated_at =
                                CURRENT_TIMESTAMP

                        WHERE system_scope_id = ?
                          AND active = TRUE
                        """,
                        systemScopeId
                );


        if (
                updated == 0
        ) {

            throw new IllegalArgumentException(
                    "System Scope record not found."
            );
        }
    }
}