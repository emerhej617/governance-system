package com.governance.backend.controller;

import com.governance.backend.service.ConfigurationBaselineService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/configuration-baseline")
@CrossOrigin(origins = "http://localhost:5173")
public class ConfigurationBaselineController {

    private final ConfigurationBaselineService
            configurationBaselineService;


    public ConfigurationBaselineController(
            ConfigurationBaselineService
                    configurationBaselineService
    ) {

        this.configurationBaselineService =
                configurationBaselineService;
    }


    // =====================================================
    // GET ALL
    //
    // GET /api/configuration-baseline
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllRecords() {

        return configurationBaselineService
                .getAllRecords();
    }


    // =====================================================
    // GET ONE
    //
    // GET /api/configuration-baseline/{id}
    // =====================================================

    @GetMapping("/{recordId}")
    public Map<String, Object>
    getRecordById(
            @PathVariable
            Long recordId
    ) {

        return configurationBaselineService
                .getRecordById(
                        recordId
                );
    }


    // =====================================================
    // CREATE
    //
    // POST /api/configuration-baseline
    // =====================================================

    @PostMapping
    @ResponseStatus(
            HttpStatus.CREATED
    )
    public Map<String, Object>
    createRecord(
            @RequestBody
            CreateConfigurationBaselineRequest
                    request
    ) {

        return configurationBaselineService
                .createRecord(
                        request.configurationItemName(),
                        request.uniqueId(),
                        request.module(),
                        request.environments(),
                        request.effectiveDate(),
                        request.approvalRef(),
                        request.configurationValues()
                );
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record
    CreateConfigurationBaselineRequest(

            String configurationItemName,

            String uniqueId,

            String module,

            List<String> environments,

            String effectiveDate,

            String approvalRef,

            String configurationValues

    ) {
    }
}