package com.governance.backend.controller;

import com.governance.backend.service.UarfReferenceService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/uarf-reference")
@CrossOrigin(origins = "http://localhost:5173")
public class UarfReferenceController {

    private final UarfReferenceService uarfReferenceService;

    public UarfReferenceController(
            UarfReferenceService uarfReferenceService
    ) {
        this.uarfReferenceService = uarfReferenceService;
    }

    @GetMapping("/systems")
    public List<Map<String, Object>> getSystems() {
        return uarfReferenceService.getSystems();
    }

    @GetMapping("/roles")
    public List<Map<String, Object>> getRoles(
            @RequestParam Long systemId
    ) {
        return uarfReferenceService.getRolesBySystem(
                systemId
        );
    }

    @GetMapping("/scopes")
    public List<Map<String, Object>> getScopes(
            @RequestParam Long systemId
    ) {
        return uarfReferenceService.getScopesBySystem(
                systemId
        );
    }

    @GetMapping("/environments")
    public List<Map<String, Object>> getEnvironments(
            @RequestParam Long systemId,
            @RequestParam String scopeCode
    ) {
        return uarfReferenceService.getEnvironments(
                systemId,
                scopeCode
        );
    }
}