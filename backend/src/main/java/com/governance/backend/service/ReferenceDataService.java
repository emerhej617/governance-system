package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ReferenceDataService {

    private final JdbcTemplate jdbcTemplate;

    public ReferenceDataService(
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

    public List<Map<String, Object>> getRequestTypes() {
        return jdbcTemplate.queryForList("""
                SELECT
                    request_type_id AS id,
                    request_type_code AS code,
                    request_type_name AS name
                FROM governance.request_types
                WHERE active = true
                ORDER BY request_type_id
                """);
    }

    public List<Map<String, Object>> getUserTypes() {
        return jdbcTemplate.queryForList("""
                SELECT
                    user_type_id AS id,
                    user_type_code AS code,
                    user_type_name AS name
                FROM governance.user_types
                WHERE active = true
                ORDER BY user_type_id
                """);
    }

    public List<Map<String, Object>> getAccessTypes() {
        return jdbcTemplate.queryForList("""
                SELECT
                    access_type_id AS id,
                    access_type_code AS code,
                    access_type_name AS name
                FROM governance.access_types
                WHERE active = true
                ORDER BY access_type_id
                """);
    }

    public List<Map<String, Object>> getPeople() {
        return jdbcTemplate.queryForList("""
                SELECT
                    person_id AS id,
                    full_name AS name
                FROM governance.people
                WHERE active = true
                ORDER BY full_name
                """);
    }
}