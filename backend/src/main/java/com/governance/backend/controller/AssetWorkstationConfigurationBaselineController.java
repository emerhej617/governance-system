package com.governance.backend.controller;

import com.governance.backend.service.AssetWorkstationConfigurationBaselineService;

import org.springframework.http.HttpStatus;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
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
@RequestMapping("/api/asset-workstation-configuration-baseline")
@CrossOrigin(origins = "http://localhost:5173")
public class AssetWorkstationConfigurationBaselineController {

    private final AssetWorkstationConfigurationBaselineService service;


    public AssetWorkstationConfigurationBaselineController(
            AssetWorkstationConfigurationBaselineService service
    ) {
        this.service = service;
    }


    // =====================================================
    // GET ALL
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllRecords() {

        return service.getAllRecords();
    }


    // =====================================================
    // GET ONE
    // =====================================================

    @GetMapping("/{id}")
    public Map<String, Object>
    getRecordById(
            @PathVariable Long id
    ) {

        return service.getRecordById(
                id
        );
    }


    // =====================================================
    // CREATE
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object>
    createRecord(
            @RequestBody CreateWorkstationConfigurationBaselineRequest request
    ) {

        return service.createRecord(
                request.approvedLicensedOperatingSystem(),
                request.domainMembership(),
                request.securityPolicyEnforcement(),
                request.approvedAntivirus(),
                request.deploymentApprovedStandardApplications(),
                request.automatedBackupAgentsConfiguration()
        );
    }


    // =====================================================
    // DELETE
    // =====================================================

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRecord(
            @PathVariable Long id
    ) {

        service.deleteRecord(
                id
        );
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record CreateWorkstationConfigurationBaselineRequest(
            String approvedLicensedOperatingSystem,
            String domainMembership,
            String securityPolicyEnforcement,
            String approvedAntivirus,
            String deploymentApprovedStandardApplications,
            String automatedBackupAgentsConfiguration
    ) {
    }
}