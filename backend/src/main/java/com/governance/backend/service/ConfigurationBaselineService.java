package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.Array;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class ConfigurationBaselineService {

    private final JdbcTemplate jdbcTemplate;


    public ConfigurationBaselineService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }


    // =====================================================
    // GET ALL RECORDS
    // =====================================================

    public List<Map<String, Object>> getAllRecords() {

        String sql = """
                SELECT
                    configuration_baseline_id,
                    configuration_item_name,
                    unique_id,
                    module,
                    environments,
                    effective_date,
                    approval_ref,
                    configuration_values,
                    created_at,
                    updated_at
                FROM governance.configuration_baseline_records
                ORDER BY configuration_baseline_id DESC
                """;


        return jdbcTemplate.query(
                sql,
                (rs, rowNum) -> mapRow(rs)
        );
    }


    // =====================================================
    // GET ONE RECORD
    // =====================================================

    public Map<String, Object> getRecordById(
            Long recordId
    ) {

        String sql = """
                SELECT
                    configuration_baseline_id,
                    configuration_item_name,
                    unique_id,
                    module,
                    environments,
                    effective_date,
                    approval_ref,
                    configuration_values,
                    created_at,
                    updated_at
                FROM governance.configuration_baseline_records
                WHERE configuration_baseline_id = ?
                """;


        List<Map<String, Object>> results =
                jdbcTemplate.query(
                        sql,
                        (rs, rowNum) -> mapRow(rs),
                        recordId
                );


        if (results.isEmpty()) {

            throw new IllegalArgumentException(
                    "Configuration baseline record not found."
            );
        }


        return results.get(0);
    }


    // =====================================================
    // CREATE RECORD
    // =====================================================

    public Map<String, Object> createRecord(
            String configurationItemName,
            String uniqueId,
            String module,
            List<String> environments,
            String effectiveDate,
            String approvalRef,
            String configurationValues
    ) {

        String cleanItemName =
                cleanRequired(
                        configurationItemName,
                        "Configuration Item Name"
                );


        String cleanUniqueId =
                cleanRequired(
                        uniqueId,
                        "Unique ID"
                );


        String cleanModule =
                cleanRequired(
                        module,
                        "Module"
                );


        List<String> cleanEnvironments =
                cleanEnvironments(
                        environments
                );


        String cleanEffectiveDate =
                cleanOptional(
                        effectiveDate
                );


        String cleanApprovalRef =
                cleanOptional(
                        approvalRef
                );


        String cleanConfigurationValues =
                cleanOptional(
                        configurationValues
                );


        /*
         * We join the selected environments temporarily,
         * then PostgreSQL converts them into TEXT[].
         *
         * Example:
         *
         * Java:
         * Prod|||UAT
         *
         * PostgreSQL:
         * {Prod,UAT}
         */

        String environmentsValue =
                String.join(
                        "|||",
                        cleanEnvironments
                );


        String sql = """
                INSERT INTO governance.configuration_baseline_records
                (
                    configuration_item_name,
                    unique_id,
                    module,
                    environments,
                    effective_date,
                    approval_ref,
                    configuration_values,
                    created_at,
                    updated_at
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    string_to_array(?, '|||'),
                    ?,
                    ?,
                    ?,
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
                RETURNING configuration_baseline_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanItemName,
                        cleanUniqueId,
                        cleanModule,
                        environmentsValue,
                        cleanEffectiveDate,
                        cleanApprovalRef,
                        cleanConfigurationValues
                );


        if (newId == null) {

            throw new IllegalStateException(
                    "Unable to create configuration baseline record."
            );
        }


        return getRecordById(
                newId
        );
    }


    // =====================================================
    // MAP DATABASE ROW
    // =====================================================

    private Map<String, Object> mapRow(
            ResultSet rs
    ) throws java.sql.SQLException {

        Map<String, Object> row =
                new LinkedHashMap<>();


        row.put(
                "configurationBaselineId",
                rs.getLong(
                        "configuration_baseline_id"
                )
        );


        row.put(
                "configurationItemName",
                rs.getString(
                        "configuration_item_name"
                )
        );


        row.put(
                "uniqueId",
                rs.getString(
                        "unique_id"
                )
        );


        row.put(
                "module",
                rs.getString(
                        "module"
                )
        );


        row.put(
                "environments",
                readEnvironmentArray(
                        rs.getArray(
                                "environments"
                        )
                )
        );


        row.put(
                "effectiveDate",
                rs.getString(
                        "effective_date"
                )
        );


        row.put(
                "approvalRef",
                rs.getString(
                        "approval_ref"
                )
        );


        row.put(
                "configurationValues",
                rs.getString(
                        "configuration_values"
                )
        );


        row.put(
                "createdAt",
                rs.getObject(
                        "created_at"
                )
        );


        row.put(
                "updatedAt",
                rs.getObject(
                        "updated_at"
                )
        );


        return row;
    }


    // =====================================================
    // READ POSTGRES TEXT[]
    // =====================================================

    private List<String> readEnvironmentArray(
            Array sqlArray
    ) throws java.sql.SQLException {

        List<String> values =
                new ArrayList<>();


        if (sqlArray == null) {

            return values;
        }


        Object rawArray =
                sqlArray.getArray();


        if (rawArray instanceof Object[] objects) {

            for (Object object : objects) {

                if (object != null) {

                    values.add(
                            object.toString()
                    );
                }
            }
        }


        return values;
    }


    // =====================================================
    // REQUIRED VALUE
    // =====================================================

    private String cleanRequired(
            String value,
            String fieldName
    ) {

        if (
                value == null ||
                value.trim().isEmpty()
        ) {

            throw new IllegalArgumentException(
                    fieldName +
                            " is required."
            );
        }


        return value.trim();
    }


    // =====================================================
    // OPTIONAL VALUE
    // =====================================================

    private String cleanOptional(
            String value
    ) {

        if (value == null) {

            return null;
        }


        String cleaned =
                value.trim();


        return cleaned.isEmpty()
                ? null
                : cleaned;
    }


    // =====================================================
    // ENVIRONMENT VALIDATION
    // =====================================================

    private List<String> cleanEnvironments(
            List<String> environments
    ) {

        if (
                environments == null ||
                environments.isEmpty()
        ) {

            throw new IllegalArgumentException(
                    "At least one Environment is required."
            );
        }


        List<String> cleaned =
                environments
                        .stream()
                        .filter(
                                value ->
                                        value != null &&
                                        !value.trim().isEmpty()
                        )
                        .map(String::trim)
                        .distinct()
                        .toList();


        if (cleaned.isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one Environment is required."
            );
        }


        return cleaned;
    }
}