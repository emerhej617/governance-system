package com.governance.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/api/configuration-baseline")
@CrossOrigin(origins = "http://localhost:5173")
public class ConfigurationBaselineRemoveController {

    private final JdbcTemplate jdbcTemplate;


    public ConfigurationBaselineRemoveController(
            JdbcTemplate jdbcTemplate
    ) {

        this.jdbcTemplate =
                jdbcTemplate;
    }


    // =====================================================
    // PERMANENTLY DELETE CONFIGURATION RECORD
    //
    // DELETE /api/configuration-baseline/{id}
    // =====================================================

    @DeleteMapping("/{configurationBaselineId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRecord(
            @PathVariable Long configurationBaselineId
    ) {

        String sql = """
                DELETE FROM governance.configuration_baseline_records
                WHERE configuration_baseline_id = ?
                """;


        int deleted =
                jdbcTemplate.update(
                        sql,
                        configurationBaselineId
                );


        if (deleted == 0) {

            throw new IllegalArgumentException(
                    "Configuration Baseline record not found."
            );
        }
    }
}