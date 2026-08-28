package com.governance.backend.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.Array;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;


@Service
public class SecurityIncidentService {

    private final JdbcTemplate jdbcTemplate;


    public SecurityIncidentService(
            JdbcTemplate jdbcTemplate
    ) {

        this.jdbcTemplate =
                jdbcTemplate;
    }


    // =====================================================
    // GET ALL ACTIVE SECURITY INCIDENTS
    // =====================================================

    public List<Map<String, Object>>
    getAllIncidents() {

        String sql = """
                SELECT
                    security_incident_id,
                    incident_reference,
                    incident_date,
                    incident_time,
                    description,
                    affected_systems,
                    severity,
                    responsible_officer,
                    root_cause,
                    corrective_actions_taken,
                    resolution_sign_off,
                    created_at
                FROM governance.security_incidents
                WHERE removed = FALSE
                ORDER BY security_incident_id DESC
                """;


        return jdbcTemplate.query(
                sql,
                (
                        rs,
                        rowNum
                ) ->
                        mapRow(
                                rs
                        )
        );
    }


    // =====================================================
    // GET ONE ACTIVE SECURITY INCIDENT
    // =====================================================

    public Map<String, Object>
    getIncidentById(
            Long incidentId
    ) {

        String sql = """
                SELECT
                    security_incident_id,
                    incident_reference,
                    incident_date,
                    incident_time,
                    description,
                    affected_systems,
                    severity,
                    responsible_officer,
                    root_cause,
                    corrective_actions_taken,
                    resolution_sign_off,
                    created_at
                FROM governance.security_incidents
                WHERE security_incident_id = ?
                  AND removed = FALSE
                """;


        List<Map<String, Object>> results =
                jdbcTemplate.query(
                        sql,
                        (
                                rs,
                                rowNum
                        ) ->
                                mapRow(
                                        rs
                                ),
                        incidentId
                );


        if (
                results.isEmpty()
        ) {

            throw new IllegalArgumentException(
                    "Security incident not found."
            );
        }


        return results.get(
                0
        );
    }


    // =====================================================
    // CREATE SECURITY INCIDENT
    // =====================================================

    public Map<String, Object>
    createIncident(
            String incidentReference,
            String incidentDate,
            String incidentTime,
            String description,
            List<String> affectedSystems,
            String severity,
            String responsibleOfficer,
            String rootCause,
            String correctiveActionsTaken,
            String resolutionSignOff
    ) {

        String cleanReference =
                cleanRequired(
                        incidentReference,
                        "Incident Reference"
                );


        LocalDate cleanDate =
                parseDate(
                        incidentDate
                );


        LocalTime cleanTime =
                parseTime(
                        incidentTime
                );


        String cleanDescription =
                cleanRequired(
                        description,
                        "Description"
                );


        List<String> cleanSystems =
                cleanAffectedSystems(
                        affectedSystems
                );


        /*
         * IMPORTANT:
         *
         * Severity is FREE TEXT.
         *
         * We do NOT force:
         * Critical
         * Major
         * Minor
         *
         * because the Word document
         * only defines the category "Severity".
         */

        String cleanSeverity =
                cleanRequired(
                        severity,
                        "Severity"
                );


        String cleanResponsibleOfficer =
                cleanRequired(
                        responsibleOfficer,
                        "Responsible Officer"
                );


        String cleanRootCause =
                cleanRequired(
                        rootCause,
                        "Root Cause"
                );


        String cleanCorrectiveActions =
                cleanRequired(
                        correctiveActionsTaken,
                        "Corrective Actions Taken"
                );


        String cleanResolutionSignOff =
                cleanRequired(
                        resolutionSignOff,
                        "Resolution / Sign-Off"
                );


        String affectedSystemsValue =
                String.join(
                        "|||",
                        cleanSystems
                );


        String sql = """
                INSERT INTO governance.security_incidents
                (
                    incident_reference,
                    incident_date,
                    incident_time,
                    description,
                    affected_systems,
                    severity,
                    responsible_officer,
                    root_cause,
                    corrective_actions_taken,
                    resolution_sign_off,
                    removed,
                    created_at
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    string_to_array(?, '|||'),
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    FALSE,
                    CURRENT_TIMESTAMP
                )
                RETURNING security_incident_id
                """;


        Long newId =
                jdbcTemplate.queryForObject(
                        sql,
                        Long.class,
                        cleanReference,
                        cleanDate,
                        cleanTime,
                        cleanDescription,
                        affectedSystemsValue,
                        cleanSeverity,
                        cleanResponsibleOfficer,
                        cleanRootCause,
                        cleanCorrectiveActions,
                        cleanResolutionSignOff
                );


        if (
                newId == null
        ) {

            throw new IllegalStateException(
                    "Unable to create Security Incident."
            );
        }


        return getIncidentById(
                newId
        );
    }


    // =====================================================
    // REMOVE FROM ACTIVE REGISTER
    //
    // THIS DOES NOT DELETE THE DATABASE ROW
    // =====================================================

    public void removeIncident(
            Long incidentId
    ) {

        String sql = """
                UPDATE governance.security_incidents
                SET
                    removed = TRUE,
                    removed_at = CURRENT_TIMESTAMP
                WHERE security_incident_id = ?
                  AND removed = FALSE
                """;


        int updated =
                jdbcTemplate.update(
                        sql,
                        incidentId
                );


        if (
                updated == 0
        ) {

            throw new IllegalArgumentException(
                    "Security incident not found or already removed."
            );
        }
    }


    // =====================================================
    // MAP DATABASE ROW
    // =====================================================

    private Map<String, Object>
    mapRow(
            ResultSet rs
    ) throws SQLException {

        Map<String, Object> row =
                new LinkedHashMap<>();


        row.put(
                "securityIncidentId",
                rs.getLong(
                        "security_incident_id"
                )
        );


        row.put(
                "incidentReference",
                rs.getString(
                        "incident_reference"
                )
        );


        LocalDate date =
                rs.getObject(
                        "incident_date",
                        LocalDate.class
                );


        row.put(
                "incidentDate",
                date != null
                        ? date.toString()
                        : null
        );


        LocalTime time =
                rs.getObject(
                        "incident_time",
                        LocalTime.class
                );


        row.put(
                "incidentTime",
                time != null
                        ? formatTime(
                                time
                        )
                        : null
        );


        row.put(
                "description",
                rs.getString(
                        "description"
                )
        );


        row.put(
                "affectedSystems",
                readTextArray(
                        rs.getArray(
                                "affected_systems"
                        )
                )
        );


        row.put(
                "severity",
                rs.getString(
                        "severity"
                )
        );


        row.put(
                "responsibleOfficer",
                rs.getString(
                        "responsible_officer"
                )
        );


        row.put(
                "rootCause",
                rs.getString(
                        "root_cause"
                )
        );


        row.put(
                "correctiveActionsTaken",
                rs.getString(
                        "corrective_actions_taken"
                )
        );


        row.put(
                "resolutionSignOff",
                rs.getString(
                        "resolution_sign_off"
                )
        );


        row.put(
                "createdAt",
                rs.getObject(
                        "created_at"
                )
        );


        return row;
    }


    // =====================================================
    // POSTGRESQL TEXT ARRAY
    // =====================================================

    private List<String>
    readTextArray(
            Array sqlArray
    ) throws SQLException {

        List<String> values =
                new ArrayList<>();


        if (
                sqlArray == null
        ) {

            return values;
        }


        Object rawArray =
                sqlArray.getArray();


        if (
                rawArray instanceof Object[] objects
        ) {

            for (
                    Object object :
                    objects
            ) {

                if (
                        object != null
                ) {

                    values.add(
                            object.toString()
                    );
                }
            }
        }


        return values;
    }


    // =====================================================
    // REQUIRED TEXT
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
    // AFFECTED SYSTEMS
    // =====================================================

    private List<String>
    cleanAffectedSystems(
            List<String> systems
    ) {

        if (
                systems == null ||
                systems.isEmpty()
        ) {

            throw new IllegalArgumentException(
                    "Affected Systems is required."
            );
        }


        List<String> cleaned =
                systems
                        .stream()
                        .filter(
                                value ->
                                        value != null &&
                                        !value.trim().isEmpty()
                        )
                        .map(
                                String::trim
                        )
                        .distinct()
                        .toList();


        if (
                cleaned.isEmpty()
        ) {

            throw new IllegalArgumentException(
                    "Affected Systems is required."
            );
        }


        return cleaned;
    }


    // =====================================================
    // DATE
    // =====================================================

    private LocalDate parseDate(
            String value
    ) {

        try {

            return LocalDate.parse(
                    cleanRequired(
                            value,
                            "Date"
                    )
            );

        } catch (
                Exception exception
        ) {

            throw new IllegalArgumentException(
                    "Date must be valid."
            );
        }
    }


    // =====================================================
    // TIME
    // =====================================================

    private LocalTime parseTime(
            String value
    ) {

        try {

            return LocalTime.parse(
                    cleanRequired(
                            value,
                            "Time"
                    )
            );

        } catch (
                Exception exception
        ) {

            throw new IllegalArgumentException(
                    "Time must be valid."
            );
        }
    }


    // =====================================================
    // FORMAT TIME
    // =====================================================

    private String formatTime(
            LocalTime time
    ) {

        return String.format(
                "%02d:%02d",
                time.getHour(),
                time.getMinute()
        );
    }
}