package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.Date;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class AssetUserAssignmentService {

    private final JdbcTemplate jdbcTemplate;


    public AssetUserAssignmentService(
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
                    asset_user_assignment_id,
                    asset_tag,
                    device_description,
                    assigned_user,
                    department,
                    assignment_date
                FROM governance.asset_user_assignment
                ORDER BY asset_user_assignment_id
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
                            "assetUserAssignmentId",
                            rs.getLong(
                                    "asset_user_assignment_id"
                            )
                    );


                    row.put(
                            "assetTag",
                            rs.getString(
                                    "asset_tag"
                            )
                    );


                    row.put(
                            "deviceDescription",
                            rs.getString(
                                    "device_description"
                            )
                    );


                    row.put(
                            "assignedUser",
                            rs.getString(
                                    "assigned_user"
                            )
                    );


                    row.put(
                            "department",
                            rs.getString(
                                    "department"
                            )
                    );


                    row.put(
                            "assignmentDate",
                            rs.getDate(
                                    "assignment_date"
                            ).toLocalDate()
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
                    asset_user_assignment_id,
                    asset_tag,
                    device_description,
                    assigned_user,
                    department,
                    assignment_date
                FROM governance.asset_user_assignment
                WHERE asset_user_assignment_id = ?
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
                                    "assetUserAssignmentId",
                                    rs.getLong(
                                            "asset_user_assignment_id"
                                    )
                            );


                            row.put(
                                    "assetTag",
                                    rs.getString(
                                            "asset_tag"
                                    )
                            );


                            row.put(
                                    "deviceDescription",
                                    rs.getString(
                                            "device_description"
                                    )
                            );


                            row.put(
                                    "assignedUser",
                                    rs.getString(
                                            "assigned_user"
                                    )
                            );


                            row.put(
                                    "department",
                                    rs.getString(
                                            "department"
                                    )
                            );


                            row.put(
                                    "assignmentDate",
                                    rs.getDate(
                                            "assignment_date"
                                    ).toLocalDate()
                            );


                            return row;
                        },
                        id
                );


        if (records.isEmpty()) {

            throw new IllegalArgumentException(
                    "User Assignment record not found."
            );
        }


        return records.get(0);
    }


    // =====================================================
    // CREATE
    // =====================================================

    public Map<String, Object>
    createRecord(
            String assetTag,
            String deviceDescription,
            String assignedUser,
            String department,
            LocalDate assignmentDate
    ) {

        String cleanAssetTag =
                requireText(
                        assetTag,
                        "Asset Tag"
                );


        String cleanDeviceDescription =
                requireText(
                        deviceDescription,
                        "Device Description"
                );


        String cleanAssignedUser =
                requireText(
                        assignedUser,
                        "Assigned User"
                );


        String cleanDepartment =
                requireText(
                        department,
                        "Department"
                );


        if (assignmentDate == null) {

            throw new IllegalArgumentException(
                    "Assignment Date is required."
            );
        }


        String sql = """
                INSERT INTO governance.asset_user_assignment
                (
                    asset_tag,
                    device_description,
                    assigned_user,
                    department,
                    assignment_date,
                    created_at,
                    updated_at
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
                RETURNING asset_user_assignment_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanAssetTag,
                        cleanDeviceDescription,
                        cleanAssignedUser,
                        cleanDepartment,
                        Date.valueOf(
                                assignmentDate
                        )
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create User Assignment record."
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
                DELETE FROM governance.asset_user_assignment
                WHERE asset_user_assignment_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        id
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "User Assignment record not found."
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