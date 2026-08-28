package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class UarfReferenceService {

    private final JdbcTemplate jdbcTemplate;

    public UarfReferenceService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Map<String, Object>> getSystems() {
        return jdbcTemplate.queryForList("""
                SELECT
                    system_id AS id,
                    system_code AS code,
                    system_name AS name
                FROM governance.systems
                ORDER BY system_name
                """);
    }

    public List<Map<String, Object>> getRolesBySystem(
            Long systemId
    ) {
        return jdbcTemplate.queryForList("""
                SELECT
                    role_id AS id,
                    role_name AS name
                FROM governance.roles
                WHERE system_id = ?
                  AND active = true
                ORDER BY role_name
                """,
                systemId
        );
    }

    public List<Map<String, Object>> getScopesBySystem(
            Long systemId
    ) {
        return jdbcTemplate.queryForList("""
                SELECT DISTINCT
                    scope_code AS code,
                    scope_name AS name
                FROM governance.system_scopes
                WHERE system_id = ?
                  AND active = true
                ORDER BY scope_name
                """,
                systemId
        );
    }

    public List<Map<String, Object>> getEnvironments(
            Long systemId,
            String scopeCode
    ) {
        return jdbcTemplate.queryForList("""
                SELECT DISTINCT
                    e.environment_id AS id,
                    e.environment_code AS code,
                    e.environment_name AS name
                FROM governance.system_scopes ss
                JOIN governance.environments e
                    ON e.environment_id = ss.environment_id
                WHERE ss.system_id = ?
                  AND ss.scope_code = ?
                  AND ss.active = true
                  AND e.active = true
                ORDER BY e.environment_name
                """,
                systemId,
                scopeCode
        );
    }
}