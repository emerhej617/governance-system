package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;


@Service
public class ControlledListsService {

    private final JdbcTemplate jdbcTemplate;


    public ControlledListsService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate =
                jdbcTemplate;
    }


    // =====================================================
    // GET ALL CONTROLLED LISTS
    // =====================================================

    public Map<String, Object>
    getControlledLists() {

        Map<String, Object> result =
                new LinkedHashMap<>();


        result.put(
                "requestTypes",
                jdbcTemplate.queryForList("""
                        SELECT
                            request_type_id AS "id",
                            request_type_code AS "code",
                            request_type_name AS "name"

                        FROM governance.request_types

                        WHERE active = TRUE

                        ORDER BY
                            CASE request_type_code
                                WHEN 'ADD_USER' THEN 1
                                WHEN 'ADD_ROLE' THEN 2
                                WHEN 'REMOVE_ROLE' THEN 3
                                WHEN 'REMOVE_USER' THEN 4
                                ELSE 100
                            END,
                            request_type_name
                        """)
        );


        result.put(
                "passwordPolicies",
                jdbcTemplate.queryForList("""
                        SELECT
                            password_policy_id AS "id",
                            policy_code AS "code",
                            policy_name AS "name"

                        FROM governance.password_policies

                        WHERE active = TRUE

                        ORDER BY
                            CASE policy_code
                                WHEN 'FROM_EMAIL' THEN 1
                                WHEN 'LOCAL_PASSWORD' THEN 2
                                ELSE 100
                            END,
                            policy_name
                        """)
        );


        result.put(
                "userTypes",
                jdbcTemplate.queryForList("""
                        SELECT
                            user_type_id AS "id",
                            user_type_code AS "code",
                            user_type_name AS "name"

                        FROM governance.user_types

                        WHERE active = TRUE

                        ORDER BY
                            CASE user_type_code
                                WHEN 'INTERNAL' THEN 1
                                WHEN 'EXTERNAL' THEN 2
                                ELSE 100
                            END,
                            user_type_name
                        """)
        );


        result.put(
                "accessTypes",
                jdbcTemplate.queryForList("""
                        SELECT
                            access_type_id AS "id",
                            access_type_code AS "code",
                            access_type_name AS "name"

                        FROM governance.access_types

                        WHERE active = TRUE

                        ORDER BY
                            CASE access_type_code
                                WHEN 'PERMANENT' THEN 1
                                WHEN 'TEMPORARY' THEN 2
                                ELSE 100
                            END,
                            access_type_name
                        """)
        );


        return result;
    }


    // =====================================================
    // ADD VALUE
    // =====================================================

    @Transactional
    public void addValue(
            String listType,
            String value
    ) {

        if (
                listType == null ||
                listType.isBlank()
        ) {

            throw new IllegalArgumentException(
                    "List type is required"
            );
        }


        if (
                value == null ||
                value.isBlank()
        ) {

            throw new IllegalArgumentException(
                    "Value is required"
            );
        }


        String cleanValue =
                value.trim();


        String code =
                createCode(
                        cleanValue
                );


        switch (
                listType
                        .trim()
                        .toUpperCase(
                                Locale.ROOT
                        )
        ) {

            case "REQUEST_TYPE" ->
                    addRequestType(
                            code,
                            cleanValue
                    );


            case "PASSWORD_POLICY" ->
                    addPasswordPolicy(
                            code,
                            cleanValue
                    );


            case "USER_TYPE" ->
                    addUserType(
                            code,
                            cleanValue
                    );


            case "ACCESS_TYPE" ->
                    addAccessType(
                            code,
                            cleanValue
                    );


            default ->
                    throw new IllegalArgumentException(
                            "Unknown controlled list type"
                    );
        }
    }


    // =====================================================
    // REMOVE VALUE
    // =====================================================

    @Transactional
    public void removeValue(
            String listType,
            Long id
    ) {

        if (
                listType == null ||
                listType.isBlank()
        ) {

            throw new IllegalArgumentException(
                    "List type is required"
            );
        }


        if (id == null) {

            throw new IllegalArgumentException(
                    "ID is required"
            );
        }


        int updated;


        switch (
                listType
                        .trim()
                        .toUpperCase(
                                Locale.ROOT
                        )
        ) {

            case "REQUEST_TYPE" ->

                    updated =
                            jdbcTemplate.update("""
                                    UPDATE governance.request_types

                                    SET
                                        active = FALSE,
                                        updated_at =
                                            CURRENT_TIMESTAMP

                                    WHERE request_type_id = ?
                                      AND active = TRUE
                                    """,
                                    id
                            );


            case "PASSWORD_POLICY" ->

                    updated =
                            jdbcTemplate.update("""
                                    UPDATE governance.password_policies

                                    SET
                                        active = FALSE,
                                        updated_at =
                                            CURRENT_TIMESTAMP

                                    WHERE password_policy_id = ?
                                      AND active = TRUE
                                    """,
                                    id
                            );


            case "USER_TYPE" ->

                    updated =
                            jdbcTemplate.update("""
                                    UPDATE governance.user_types

                                    SET
                                        active = FALSE,
                                        updated_at =
                                            CURRENT_TIMESTAMP

                                    WHERE user_type_id = ?
                                      AND active = TRUE
                                    """,
                                    id
                            );


            case "ACCESS_TYPE" ->

                    updated =
                            jdbcTemplate.update("""
                                    UPDATE governance.access_types

                                    SET
                                        active = FALSE,
                                        updated_at =
                                            CURRENT_TIMESTAMP

                                    WHERE access_type_id = ?
                                      AND active = TRUE
                                    """,
                                    id
                            );


            default ->

                    throw new IllegalArgumentException(
                            "Unknown controlled list type"
                    );
        }


        if (updated == 0) {

            throw new IllegalArgumentException(
                    "Controlled value not found."
            );
        }
    }


    // =====================================================
    // REQUEST TYPE
    // =====================================================

    private void addRequestType(
            String code,
            String name
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT request_type_id

                        FROM governance.request_types

                        WHERE LOWER(request_type_name)
                              = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        name
                );


        if (
                !existing.isEmpty()
        ) {

            jdbcTemplate.update("""
                    UPDATE governance.request_types

                    SET
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE request_type_id = ?
                    """,
                    existing.get(0)
            );


            return;
        }


        jdbcTemplate.update("""
                INSERT INTO governance.request_types
                (
                    request_type_code,
                    request_type_name,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    TRUE
                )
                """,
                code,
                name
        );
    }


    // =====================================================
    // PASSWORD POLICY
    // =====================================================

    private void addPasswordPolicy(
            String code,
            String name
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT password_policy_id

                        FROM governance.password_policies

                        WHERE LOWER(policy_name)
                              = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        name
                );


        if (
                !existing.isEmpty()
        ) {

            jdbcTemplate.update("""
                    UPDATE governance.password_policies

                    SET
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE password_policy_id = ?
                    """,
                    existing.get(0)
            );


            return;
        }


        jdbcTemplate.update("""
                INSERT INTO governance.password_policies
                (
                    policy_code,
                    policy_name,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    TRUE
                )
                """,
                code,
                name
        );
    }


    // =====================================================
    // USER TYPE
    // =====================================================

    private void addUserType(
            String code,
            String name
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT user_type_id

                        FROM governance.user_types

                        WHERE LOWER(user_type_name)
                              = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        name
                );


        if (
                !existing.isEmpty()
        ) {

            jdbcTemplate.update("""
                    UPDATE governance.user_types

                    SET
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE user_type_id = ?
                    """,
                    existing.get(0)
            );


            return;
        }


        jdbcTemplate.update("""
                INSERT INTO governance.user_types
                (
                    user_type_code,
                    user_type_name,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    TRUE
                )
                """,
                code,
                name
        );
    }


    // =====================================================
    // ACCESS TYPE
    // =====================================================

    private void addAccessType(
            String code,
            String name
    ) {

        List<Long> existing =
                jdbcTemplate.queryForList("""
                        SELECT access_type_id

                        FROM governance.access_types

                        WHERE LOWER(access_type_name)
                              = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        name
                );


        if (
                !existing.isEmpty()
        ) {

            jdbcTemplate.update("""
                    UPDATE governance.access_types

                    SET
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE access_type_id = ?
                    """,
                    existing.get(0)
            );


            return;
        }


        jdbcTemplate.update("""
                INSERT INTO governance.access_types
                (
                    access_type_code,
                    access_type_name,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    TRUE
                )
                """,
                code,
                name
        );
    }


    // =====================================================
    // CREATE DATABASE CODE
    // =====================================================

    private String createCode(
            String value
    ) {

        return value
                .trim()
                .toUpperCase(
                        Locale.ROOT
                )
                .replaceAll(
                        "[^A-Z0-9]+",
                        "_"
                )
                .replaceAll(
                        "^_+|_+$",
                        ""
                );
    }
}