package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class AssetEquipmentManagementService {

    private final JdbcTemplate jdbcTemplate;


    public AssetEquipmentManagementService(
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
                    asset_equipment_management_id,
                    discrepancies_damages_non_conforming_goods,
                    procurement_supplier_notification,
                    resolution_prior_to_acceptance,
                    asset_tag,
                    ams_registration,
                    secure_storage_location
                FROM governance.asset_equipment_management
                ORDER BY asset_equipment_management_id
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
                            "assetEquipmentManagementId",
                            rs.getLong(
                                    "asset_equipment_management_id"
                            )
                    );


                    row.put(
                            "discrepanciesDamagesNonConformingGoods",
                            rs.getString(
                                    "discrepancies_damages_non_conforming_goods"
                            )
                    );


                    row.put(
                            "procurementSupplierNotification",
                            rs.getString(
                                    "procurement_supplier_notification"
                            )
                    );


                    row.put(
                            "resolutionPriorToAcceptance",
                            rs.getString(
                                    "resolution_prior_to_acceptance"
                            )
                    );


                    row.put(
                            "assetTag",
                            rs.getString(
                                    "asset_tag"
                            )
                    );


                    row.put(
                            "amsRegistration",
                            rs.getString(
                                    "ams_registration"
                            )
                    );


                    row.put(
                            "secureStorageLocation",
                            rs.getString(
                                    "secure_storage_location"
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
                    asset_equipment_management_id,
                    discrepancies_damages_non_conforming_goods,
                    procurement_supplier_notification,
                    resolution_prior_to_acceptance,
                    asset_tag,
                    ams_registration,
                    secure_storage_location
                FROM governance.asset_equipment_management
                WHERE asset_equipment_management_id = ?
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
                                    "assetEquipmentManagementId",
                                    rs.getLong(
                                            "asset_equipment_management_id"
                                    )
                            );


                            row.put(
                                    "discrepanciesDamagesNonConformingGoods",
                                    rs.getString(
                                            "discrepancies_damages_non_conforming_goods"
                                    )
                            );


                            row.put(
                                    "procurementSupplierNotification",
                                    rs.getString(
                                            "procurement_supplier_notification"
                                    )
                            );


                            row.put(
                                    "resolutionPriorToAcceptance",
                                    rs.getString(
                                            "resolution_prior_to_acceptance"
                                    )
                            );


                            row.put(
                                    "assetTag",
                                    rs.getString(
                                            "asset_tag"
                                    )
                            );


                            row.put(
                                    "amsRegistration",
                                    rs.getString(
                                            "ams_registration"
                                    )
                            );


                            row.put(
                                    "secureStorageLocation",
                                    rs.getString(
                                            "secure_storage_location"
                                    )
                            );


                            return row;
                        },
                        id
                );


        if (records.isEmpty()) {

            throw new IllegalArgumentException(
                    "Equipment Management record not found."
            );
        }


        return records.get(0);
    }


    // =====================================================
    // CREATE
    // =====================================================

    public Map<String, Object>
    createRecord(
            String discrepanciesDamagesNonConformingGoods,
            String procurementSupplierNotification,
            String resolutionPriorToAcceptance,
            String assetTag,
            String amsRegistration,
            String secureStorageLocation
    ) {

        String cleanDiscrepancies =
                requireText(
                        discrepanciesDamagesNonConformingGoods,
                        "Discrepancies / Damages / Non-Conforming Goods"
                );


        String cleanProcurement =
                requireText(
                        procurementSupplierNotification,
                        "Procurement & Supplier Notification"
                );


        String cleanResolution =
                requireText(
                        resolutionPriorToAcceptance,
                        "Resolution Prior to Acceptance"
                );


        String cleanAssetTag =
                requireText(
                        assetTag,
                        "Asset Tag"
                );


        String cleanAmsRegistration =
                requireText(
                        amsRegistration,
                        "AMS Registration"
                );


        String cleanStorageLocation =
                requireText(
                        secureStorageLocation,
                        "Secure Storage Location"
                );


        String sql = """
                INSERT INTO governance.asset_equipment_management
                (
                    discrepancies_damages_non_conforming_goods,
                    procurement_supplier_notification,
                    resolution_prior_to_acceptance,
                    asset_tag,
                    ams_registration,
                    secure_storage_location,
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
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
                RETURNING asset_equipment_management_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanDiscrepancies,
                        cleanProcurement,
                        cleanResolution,
                        cleanAssetTag,
                        cleanAmsRegistration,
                        cleanStorageLocation
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create Equipment Management record."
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
                DELETE FROM governance.asset_equipment_management
                WHERE asset_equipment_management_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        id
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "Equipment Management record not found."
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