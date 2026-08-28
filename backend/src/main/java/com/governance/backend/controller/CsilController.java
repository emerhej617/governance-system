package com.governance.backend.controller;

import com.governance.backend.service.CsilService;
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
@RequestMapping("/api/csil")
@CrossOrigin(origins = "http://localhost:5173")
public class CsilController {

    private final CsilService csilService;

    public CsilController(
            CsilService csilService
    ) {
        this.csilService = csilService;
    }

    // =====================================================
    // GET ALL CSIL SYSTEMS
    // =====================================================

    @GetMapping
    public List<Map<String, Object>> getAllSystems() {
        return csilService.getAllSystems();
    }


    // =====================================================
    // GET ONE SYSTEM
    // =====================================================

    @GetMapping("/{systemId}")
    public Map<String, Object> getSystemById(
            @PathVariable Long systemId
    ) {
        return csilService.getSystemById(systemId);
    }


    // =====================================================
    // CREATE SYSTEM
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> createSystem(
            @RequestBody CreateSystemRequest request
    ) {

        Long systemId = csilService.createSystem(
                request.systemCode(),
                request.systemName(),
                request.businessOwnerId(),
                request.systemOwnerId(),
                request.dataStewardId(),
                request.goLiveDate(),
                request.passwordPolicyId(),
                request.mfaEnabled(),
                request.backupStrategy()
        );

        return csilService.getSystemById(systemId);
    }


    // =====================================================
    // PEOPLE OPTIONS
    // =====================================================

    @GetMapping("/options/people")
    public List<Map<String, Object>> getPeople() {
        return csilService.getPeople();
    }


    // =====================================================
    // PASSWORD POLICY OPTIONS
    // =====================================================

    @GetMapping("/options/password-policies")
    public List<Map<String, Object>> getPasswordPolicies() {
        return csilService.getPasswordPolicies();
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record CreateSystemRequest(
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
    }
}