package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class CsilService {

    private final JdbcTemplate jdbcTemplate;

    public CsilService(
            JdbcTemplate jdbcTemplate
    ) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // =====================================================
    // GET ALL CSIL SYSTEMS
    // =====================================================

    public List<Map<String, Object>> getAllSystems() {

        return jdbcTemplate.queryForList("""
                SELECT
                    s.system_id AS "systemId",
                    s.system_code AS "systemCode",
                    s.system_name AS "systemName",

                    s.business_owner_id AS "businessOwnerId",
                    bo.full_name AS "businessOwnerName",

                    s.system_owner_id AS "systemOwnerId",
                    so.full_name AS "systemOwnerName",

                    s.data_steward_id AS "dataStewardId",
                    ds.full_name AS "dataStewardName",

                    s.go_live_date AS "goLiveDate",

                    s.password_policy_id AS "passwordPolicyId",
                    pp.policy_name AS "passwordPolicyName",

                    s.mfa_enabled AS "mfaEnabled",

                    s.backup_strategy AS "backupStrategy",

                    s.backup_replication_strategy
                        AS "backupReplicationStrategy",

                    s.active AS "active"

                FROM governance.systems s

                LEFT JOIN governance.people bo
                    ON bo.person_id = s.business_owner_id

                LEFT JOIN governance.people so
                    ON so.person_id = s.system_owner_id

                LEFT JOIN governance.people ds
                    ON ds.person_id = s.data_steward_id

                LEFT JOIN governance.password_policies pp
                    ON pp.password_policy_id =
                       s.password_policy_id

                ORDER BY s.system_name
                """);
    }


    // =====================================================
    // GET ONE CSIL SYSTEM
    // =====================================================

    public Map<String, Object> getSystemById(
            Long systemId
    ) {

        return jdbcTemplate.queryForMap("""
                SELECT
                    s.system_id AS "systemId",
                    s.system_code AS "systemCode",
                    s.system_name AS "systemName",

                    s.business_owner_id AS "businessOwnerId",
                    bo.full_name AS "businessOwnerName",

                    s.system_owner_id AS "systemOwnerId",
                    so.full_name AS "systemOwnerName",

                    s.data_steward_id AS "dataStewardId",
                    ds.full_name AS "dataStewardName",

                    s.go_live_date AS "goLiveDate",

                    s.password_policy_id AS "passwordPolicyId",
                    pp.policy_name AS "passwordPolicyName",

                    s.mfa_enabled AS "mfaEnabled",

                    s.backup_strategy AS "backupStrategy",

                    s.backup_replication_strategy
                        AS "backupReplicationStrategy",

                    s.active AS "active"

                FROM governance.systems s

                LEFT JOIN governance.people bo
                    ON bo.person_id = s.business_owner_id

                LEFT JOIN governance.people so
                    ON so.person_id = s.system_owner_id

                LEFT JOIN governance.people ds
                    ON ds.person_id = s.data_steward_id

                LEFT JOIN governance.password_policies pp
                    ON pp.password_policy_id =
                       s.password_policy_id

                WHERE s.system_id = ?
                """,
                systemId
        );
    }


    // =====================================================
    // CREATE CSIL SYSTEM
    // =====================================================

    public Long createSystem(
            String systemCode,
            String systemName,
            Long businessOwnerId,
            Long systemOwnerId,
            Long dataStewardId,
            String goLiveDate,
            Long passwordPolicyId,
            Boolean mfaEnabled,
            String backupStrategy
    ) {

        return jdbcTemplate.queryForObject("""
                INSERT INTO governance.systems
                (
                    system_code,
                    system_name,
                    business_owner_id,
                    system_owner_id,
                    data_steward_id,
                    go_live_date,
                    password_policy_id,
                    mfa_enabled,
                    backup_strategy,
                    active
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    CAST(? AS DATE),
                    ?,
                    ?,
                    ?,
                    TRUE
                )
                RETURNING system_id
                """,
                Long.class,
                systemCode,
                systemName,
                businessOwnerId,
                systemOwnerId,
                dataStewardId,
                goLiveDate,
                passwordPolicyId,
                mfaEnabled,
                backupStrategy
        );
    }


    // =====================================================
    // PEOPLE OPTIONS
    //
    // Used by:
    // Business Owner
    // System Owner
    // Data Steward
    // =====================================================

    public List<Map<String, Object>> getPeople() {

        return jdbcTemplate.queryForList("""
                SELECT
                    person_id AS "id",
                    full_name AS "name",
                    email AS "email",
                    job_title AS "jobTitle"
                FROM governance.people
                WHERE active = TRUE
                ORDER BY full_name
                """);
    }


    // =====================================================
    // PASSWORD POLICY OPTIONS
    // =====================================================

    public List<Map<String, Object>> getPasswordPolicies() {

        return jdbcTemplate.queryForList("""
                SELECT
                    password_policy_id AS "id",
                    policy_code AS "code",
                    policy_name AS "name"
                FROM governance.password_policies
                WHERE active = TRUE
                ORDER BY policy_name
                """);
    }
}