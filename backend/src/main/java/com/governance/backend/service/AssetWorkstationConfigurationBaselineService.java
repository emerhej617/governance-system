package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class AssetWorkstationConfigurationBaselineService {

    private final JdbcTemplate jdbcTemplate;


    public AssetWorkstationConfigurationBaselineService(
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
                    asset_workstation_configuration_baseline_id,
                    approved_licensed_operating_system,
                    domain_membership,
                    security_policy_enforcement,
                    approved_antivirus,
                    deployment_approved_standard_applications,
                    automated_backup_agents_configuration
                FROM governance.asset_workstation_configuration_baseline
                ORDER BY asset_workstation_configuration_baseline_id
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
                            "assetWorkstationConfigurationBaselineId",
                            rs.getLong(
                                    "asset_workstation_configuration_baseline_id"
                            )
                    );


                    row.put(
                            "approvedLicensedOperatingSystem",
                            rs.getString(
                                    "approved_licensed_operating_system"
                            )
                    );


                    row.put(
                            "domainMembership",
                            rs.getString(
                                    "domain_membership"
                            )
                    );


                    row.put(
                            "securityPolicyEnforcement",
                            rs.getString(
                                    "security_policy_enforcement"
                            )
                    );


                    row.put(
                            "approvedAntivirus",
                            rs.getString(
                                    "approved_antivirus"
                            )
                    );


                    row.put(
                            "deploymentApprovedStandardApplications",
                            rs.getString(
                                    "deployment_approved_standard_applications"
                            )
                    );


                    row.put(
                            "automatedBackupAgentsConfiguration",
                            rs.getString(
                                    "automated_backup_agents_configuration"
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
                    asset_workstation_configuration_baseline_id,
                    approved_licensed_operating_system,
                    domain_membership,
                    security_policy_enforcement,
                    approved_antivirus,
                    deployment_approved_standard_applications,
                    automated_backup_agents_configuration
                FROM governance.asset_workstation_configuration_baseline
                WHERE asset_workstation_configuration_baseline_id = ?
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
                                    "assetWorkstationConfigurationBaselineId",
                                    rs.getLong(
                                            "asset_workstation_configuration_baseline_id"
                                    )
                            );


                            row.put(
                                    "approvedLicensedOperatingSystem",
                                    rs.getString(
                                            "approved_licensed_operating_system"
                                    )
                            );


                            row.put(
                                    "domainMembership",
                                    rs.getString(
                                            "domain_membership"
                                    )
                            );


                            row.put(
                                    "securityPolicyEnforcement",
                                    rs.getString(
                                            "security_policy_enforcement"
                                    )
                            );


                            row.put(
                                    "approvedAntivirus",
                                    rs.getString(
                                            "approved_antivirus"
                                    )
                            );


                            row.put(
                                    "deploymentApprovedStandardApplications",
                                    rs.getString(
                                            "deployment_approved_standard_applications"
                                    )
                            );


                            row.put(
                                    "automatedBackupAgentsConfiguration",
                                    rs.getString(
                                            "automated_backup_agents_configuration"
                                    )
                            );


                            return row;
                        },
                        id
                );


        if (records.isEmpty()) {

            throw new IllegalArgumentException(
                    "Workstation Configuration Baseline record not found."
            );
        }


        return records.get(0);
    }


    // =====================================================
    // CREATE
    // =====================================================

    public Map<String, Object>
    createRecord(
            String approvedLicensedOperatingSystem,
            String domainMembership,
            String securityPolicyEnforcement,
            String approvedAntivirus,
            String deploymentApprovedStandardApplications,
            String automatedBackupAgentsConfiguration
    ) {

        String cleanOperatingSystem =
                requireText(
                        approvedLicensedOperatingSystem,
                        "Approved and licensed Operating system"
                );


        String cleanDomainMembership =
                requireText(
                        domainMembership,
                        "Domain Membership"
                );


        String cleanSecurityPolicy =
                requireText(
                        securityPolicyEnforcement,
                        "Security Policy Enforcement"
                );


        String cleanAntivirus =
                requireText(
                        approvedAntivirus,
                        "Approved Antivirus"
                );


        String cleanApplications =
                requireText(
                        deploymentApprovedStandardApplications,
                        "Deployment of Approved Standard Applications"
                );


        String cleanBackupAgents =
                requireText(
                        automatedBackupAgentsConfiguration,
                        "Configuration of Automated Backup Agents where required"
                );


        String sql = """
                INSERT INTO governance.asset_workstation_configuration_baseline
                (
                    approved_licensed_operating_system,
                    domain_membership,
                    security_policy_enforcement,
                    approved_antivirus,
                    deployment_approved_standard_applications,
                    automated_backup_agents_configuration,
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
                RETURNING asset_workstation_configuration_baseline_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanOperatingSystem,
                        cleanDomainMembership,
                        cleanSecurityPolicy,
                        cleanAntivirus,
                        cleanApplications,
                        cleanBackupAgents
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create Workstation Configuration Baseline record."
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
                DELETE FROM governance.asset_workstation_configuration_baseline
                WHERE asset_workstation_configuration_baseline_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        id
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "Workstation Configuration Baseline record not found."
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