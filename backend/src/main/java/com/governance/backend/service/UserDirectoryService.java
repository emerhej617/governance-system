package com.governance.backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@Service
public class UserDirectoryService {

    private final JdbcTemplate jdbcTemplate;

    public UserDirectoryService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }


    // =====================================================
    // GET COMPLETE ACTIVE USER DIRECTORY
    // =====================================================

    public List<Map<String, Object>>
    getAllUsers() {

        return jdbcTemplate.queryForList("""
                SELECT
                    user_directory_id
                        AS "id",

                    system_username
                        AS "systemUsername",

                    full_name
                        AS "fullName",

                    job_title
                        AS "jobTitle",

                    department
                        AS "department"

                FROM governance.user_directory

                WHERE active = TRUE

                ORDER BY
                    full_name,
                    system_username
                """);
    }


    // =====================================================
    // LOOKUP USER BY SYSTEM USERNAME / EMAIL
    //
    // Later used by Live UARF:
    //
    // System Username
    //      ↓
    // Full Name
    // Job Title
    // Department
    // =====================================================

    public Map<String, Object>
    getUserByUsername(
            String systemUsername
    ) {

        if (
                systemUsername == null ||
                systemUsername.isBlank()
        ) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "System username is required"
            );
        }


        List<Map<String, Object>> users =
                jdbcTemplate.queryForList("""
                        SELECT
                            user_directory_id
                                AS "id",

                            system_username
                                AS "systemUsername",

                            full_name
                                AS "fullName",

                            job_title
                                AS "jobTitle",

                            department
                                AS "department"

                        FROM governance.user_directory

                        WHERE LOWER(system_username)
                              = LOWER(?)

                          AND active = TRUE

                        LIMIT 1
                        """,
                        systemUsername.trim()
                );


        if (users.isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found in directory"
            );
        }


        return users.get(0);
    }
}