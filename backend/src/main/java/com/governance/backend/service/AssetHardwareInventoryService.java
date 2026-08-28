package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.Date;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class AssetHardwareInventoryService {

    private final JdbcTemplate jdbcTemplate;


    public AssetHardwareInventoryService(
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
                    hardware_inventory_id,
                    equipment_id,
                    assets_id,
                    type,
                    manufacturer,
                    model_name,
                    serial_number,
                    vendor,
                    purchase_date
                FROM governance.asset_hardware_inventory
                ORDER BY hardware_inventory_id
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
                            "hardwareInventoryId",
                            rs.getLong(
                                    "hardware_inventory_id"
                            )
                    );


                    row.put(
                            "equipmentId",
                            rs.getString(
                                    "equipment_id"
                            )
                    );


                    row.put(
                            "assetsId",
                            rs.getString(
                                    "assets_id"
                            )
                    );


                    row.put(
                            "type",
                            rs.getString(
                                    "type"
                            )
                    );


                    row.put(
                            "manufacturer",
                            rs.getString(
                                    "manufacturer"
                            )
                    );


                    row.put(
                            "modelName",
                            rs.getString(
                                    "model_name"
                            )
                    );


                    row.put(
                            "serialNumber",
                            rs.getString(
                                    "serial_number"
                            )
                    );


                    row.put(
                            "vendor",
                            rs.getString(
                                    "vendor"
                            )
                    );


                    Date purchaseDate =
                            rs.getDate(
                                    "purchase_date"
                            );


                    row.put(
                            "purchaseDate",
                            purchaseDate != null
                                    ? purchaseDate.toLocalDate()
                                    : null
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
                    hardware_inventory_id,
                    equipment_id,
                    assets_id,
                    type,
                    manufacturer,
                    model_name,
                    serial_number,
                    vendor,
                    purchase_date
                FROM governance.asset_hardware_inventory
                WHERE hardware_inventory_id = ?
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
                                    "hardwareInventoryId",
                                    rs.getLong(
                                            "hardware_inventory_id"
                                    )
                            );


                            row.put(
                                    "equipmentId",
                                    rs.getString(
                                            "equipment_id"
                                    )
                            );


                            row.put(
                                    "assetsId",
                                    rs.getString(
                                            "assets_id"
                                    )
                            );


                            row.put(
                                    "type",
                                    rs.getString(
                                            "type"
                                    )
                            );


                            row.put(
                                    "manufacturer",
                                    rs.getString(
                                            "manufacturer"
                                    )
                            );


                            row.put(
                                    "modelName",
                                    rs.getString(
                                            "model_name"
                                    )
                            );


                            row.put(
                                    "serialNumber",
                                    rs.getString(
                                            "serial_number"
                                    )
                            );


                            row.put(
                                    "vendor",
                                    rs.getString(
                                            "vendor"
                                    )
                            );


                            Date purchaseDate =
                                    rs.getDate(
                                            "purchase_date"
                                    );


                            row.put(
                                    "purchaseDate",
                                    purchaseDate != null
                                            ? purchaseDate.toLocalDate()
                                            : null
                            );


                            return row;
                        },
                        id
                );


        if (records.isEmpty()) {

            throw new IllegalArgumentException(
                    "Hardware Inventory record not found."
            );
        }


        return records.get(0);
    }


    // =====================================================
    // CREATE
    // =====================================================

    public Map<String, Object>
    createRecord(
            String equipmentId,
            String assetsId,
            String type,
            String manufacturer,
            String modelName,
            String serialNumber,
            String vendor,
            LocalDate purchaseDate
    ) {

        String cleanEquipmentId =
                requireText(
                        equipmentId,
                        "Equipment Id"
                );


        String cleanAssetsId =
                requireText(
                        assetsId,
                        "Assets Id"
                );


        String cleanType =
                requireText(
                        type,
                        "Type"
                );


        String cleanManufacturer =
                requireText(
                        manufacturer,
                        "Manufacturer"
                );


        String cleanModelName =
                requireText(
                        modelName,
                        "Model name"
                );


        String cleanSerialNumber =
                requireText(
                        serialNumber,
                        "Serial Number"
                );


        String cleanVendor =
                requireText(
                        vendor,
                        "Vendor"
                );


        if (purchaseDate == null) {

            throw new IllegalArgumentException(
                    "Purchase date is required."
            );
        }


        String sql = """
                INSERT INTO governance.asset_hardware_inventory
                (
                    equipment_id,
                    assets_id,
                    type,
                    manufacturer,
                    model_name,
                    serial_number,
                    vendor,
                    purchase_date,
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
                    ?,
                    ?,
                    ?,
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
                RETURNING hardware_inventory_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanEquipmentId,
                        cleanAssetsId,
                        cleanType,
                        cleanManufacturer,
                        cleanModelName,
                        cleanSerialNumber,
                        cleanVendor,
                        Date.valueOf(
                                purchaseDate
                        )
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create Hardware Inventory record."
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
                DELETE FROM governance.asset_hardware_inventory
                WHERE hardware_inventory_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        id
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "Hardware Inventory record not found."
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