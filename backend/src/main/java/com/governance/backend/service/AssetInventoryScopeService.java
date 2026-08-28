package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class AssetInventoryScopeService {

    private final JdbcTemplate jdbcTemplate;


    public AssetInventoryScopeService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }


    // =====================================================
    // GET ALL
    // =====================================================

    public List<Map<String, Object>>
    getAllRecords() {

        String sql = """
                SELECT
                    asset_inventory_scope_id,
                    category,
                    examples,
                    owner,
                    review_frequency
                FROM governance.asset_inventory_scope
                ORDER BY asset_inventory_scope_id
                """;


        return jdbcTemplate.query(
                sql,
                (
                        rs,
                        rowNum
                ) -> {

                    Map<String, Object> row =
                            new LinkedHashMap<>();


                    row.put(
                            "assetInventoryScopeId",
                            rs.getLong(
                                    "asset_inventory_scope_id"
                            )
                    );


                    row.put(
                            "category",
                            rs.getString(
                                    "category"
                            )
                    );


                    row.put(
                            "examples",
                            rs.getString(
                                    "examples"
                            )
                    );


                    row.put(
                            "owner",
                            rs.getString(
                                    "owner"
                            )
                    );


                    row.put(
                            "reviewFrequency",
                            rs.getString(
                                    "review_frequency"
                            )
                    );


                    return row;
                }
        );
    }


    // =====================================================
    // GET ONE
    // =====================================================

    public Map<String, Object>
    getRecordById(
            Long id
    ) {

        String sql = """
                SELECT
                    asset_inventory_scope_id,
                    category,
                    examples,
                    owner,
                    review_frequency
                FROM governance.asset_inventory_scope
                WHERE asset_inventory_scope_id = ?
                """;


        List<Map<String, Object>> records =
                jdbcTemplate.query(
                        sql,
                        (
                                rs,
                                rowNum
                        ) -> {

                            Map<String, Object> row =
                                    new LinkedHashMap<>();


                            row.put(
                                    "assetInventoryScopeId",
                                    rs.getLong(
                                            "asset_inventory_scope_id"
                                    )
                            );


                            row.put(
                                    "category",
                                    rs.getString(
                                            "category"
                                    )
                            );


                            row.put(
                                    "examples",
                                    rs.getString(
                                            "examples"
                                    )
                            );


                            row.put(
                                    "owner",
                                    rs.getString(
                                            "owner"
                                    )
                            );


                            row.put(
                                    "reviewFrequency",
                                    rs.getString(
                                            "review_frequency"
                                    )
                            );


                            return row;
                        },
                        id
                );


        if (records.isEmpty()) {

            throw new IllegalArgumentException(
                    "Inventory Scope record not found."
            );
        }


        return records.get(0);
    }


    // =====================================================
    // CREATE
    // =====================================================

    public Map<String, Object>
    createRecord(
            String category,
            String examples,
            String owner,
            String reviewFrequency
    ) {

        String cleanCategory =
                requireText(
                        category,
                        "Category"
                );


        String cleanExamples =
                requireText(
                        examples,
                        "Examples"
                );


        String cleanOwner =
                requireText(
                        owner,
                        "Owner"
                );


        String cleanReviewFrequency =
                requireText(
                        reviewFrequency,
                        "Review Frequency"
                );


        String sql = """
                INSERT INTO governance.asset_inventory_scope
                (
                    category,
                    examples,
                    owner,
                    review_frequency,
                    created_at,
                    updated_at
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
                RETURNING asset_inventory_scope_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanCategory,
                        cleanExamples,
                        cleanOwner,
                        cleanReviewFrequency
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create Inventory Scope record."
            );
        }


        return getRecordById(
                newId
        );
    }


    // =====================================================
    // PERMANENT DELETE
    // =====================================================

    public void deleteRecord(
            Long id
    ) {

        String sql = """
                DELETE FROM governance.asset_inventory_scope
                WHERE asset_inventory_scope_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        id
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "Inventory Scope record not found."
            );
        }
    }


    // =====================================================
    // VALIDATION
    // =====================================================

    private String requireText(
            String value,
            String fieldName
    ) {

        if (
                value == null ||
                value.trim().isEmpty()
        ) {

            throw new IllegalArgumentException(
                    fieldName + " is required."
            );
        }


        return value.trim();
    }
}