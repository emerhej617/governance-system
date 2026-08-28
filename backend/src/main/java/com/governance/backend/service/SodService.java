package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class SodService {

    private final JdbcTemplate jdbcTemplate;

    public SodService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }


    // =====================================================
    // GET COMPLETE SoD MATRIX
    //
    // Visible Word columns:
    //
    // Function A
    // Must Not Combine With (Function B)
    // Risk if Combined
    // =====================================================

    public List<Map<String, Object>>
    getAllConflicts() {

        return jdbcTemplate.queryForList("""
                SELECT
                    sc.sod_conflict_id
                        AS "sodConflictId",

                    function_a.function_name
                        AS "functionA",

                    function_b.function_name
                        AS "functionB",

                    sc.risk_description
                        AS "riskIfCombined"

                FROM governance.sod_conflicts sc

                JOIN governance.business_functions function_a
                    ON function_a.business_function_id =
                       sc.function_a_id

                JOIN governance.business_functions function_b
                    ON function_b.business_function_id =
                       sc.function_b_id

                WHERE sc.active = TRUE

                ORDER BY sc.sod_conflict_id
                """);
    }


    // =====================================================
    // GET ONE CONFLICT
    // =====================================================

    public Map<String, Object>
    getConflictById(
            Long conflictId
    ) {

        return jdbcTemplate.queryForMap("""
                SELECT
                    sc.sod_conflict_id
                        AS "sodConflictId",

                    function_a.function_name
                        AS "functionA",

                    function_b.function_name
                        AS "functionB",

                    sc.risk_description
                        AS "riskIfCombined"

                FROM governance.sod_conflicts sc

                JOIN governance.business_functions function_a
                    ON function_a.business_function_id =
                       sc.function_a_id

                JOIN governance.business_functions function_b
                    ON function_b.business_function_id =
                       sc.function_b_id

                WHERE sc.sod_conflict_id = ?
                  AND sc.active = TRUE
                """,
                conflictId
        );
    }


    // =====================================================
    // CREATE / UPDATE CONFLICT
    //
    // If a business function does not exist,
    // it is created automatically.
    //
    // If the same Function A + Function B already exists,
    // the risk is updated instead of creating a duplicate.
    // =====================================================

    @Transactional
    public Long createConflict(
            String functionA,
            String functionB,
            String riskIfCombined
    ) {

        if (
                functionA == null ||
                functionA.isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Function A is required"
            );
        }

        if (
                functionB == null ||
                functionB.isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Function B is required"
            );
        }

        if (
                riskIfCombined == null ||
                riskIfCombined.isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Risk if Combined is required"
            );
        }

        String cleanFunctionA =
                functionA.trim();

        String cleanFunctionB =
                functionB.trim();

        String cleanRisk =
                riskIfCombined.trim();


        Long functionAId =
                getOrCreateBusinessFunction(
                        cleanFunctionA
                );

        Long functionBId =
                getOrCreateBusinessFunction(
                        cleanFunctionB
                );


        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.sod_conflicts
                (
                    function_a_id,
                    function_b_id,
                    risk_description,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    TRUE
                )

                ON CONFLICT
                (
                    function_a_id,
                    function_b_id
                )

                DO UPDATE SET
                    risk_description =
                        EXCLUDED.risk_description,

                    active = TRUE,

                    updated_at =
                        CURRENT_TIMESTAMP

                RETURNING sod_conflict_id
                """,
                Long.class,
                functionAId,
                functionBId,
                cleanRisk
        );
    }


    // =====================================================
    // GET / CREATE BUSINESS FUNCTION
    // =====================================================

    private Long getOrCreateBusinessFunction(
            String functionName
    ) {

        List<Long> existingIds =
                jdbcTemplate.queryForList("""
                        SELECT business_function_id

                        FROM governance.business_functions

                        WHERE LOWER(function_name)
                              = LOWER(?)

                        LIMIT 1
                        """,
                        Long.class,
                        functionName
                );


        if (!existingIds.isEmpty()) {

            Long existingId =
                    existingIds.get(0);

            jdbcTemplate.update("""
                    UPDATE governance.business_functions

                    SET
                        active = TRUE,
                        updated_at =
                            CURRENT_TIMESTAMP

                    WHERE business_function_id = ?
                    """,
                    existingId
            );

            return existingId;
        }


        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.business_functions
                (
                    function_name,
                    active
                )
                VALUES
                (
                    ?,
                    TRUE
                )

                RETURNING business_function_id
                """,
                Long.class,
                functionName
        );
    }
}