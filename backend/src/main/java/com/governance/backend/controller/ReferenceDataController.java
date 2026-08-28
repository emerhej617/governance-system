package com.governance.backend.controller;

import com.governance.backend.service.ReferenceDataService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reference-data")
@CrossOrigin(origins = "http://localhost:5173")
public class ReferenceDataController {

    private final ReferenceDataService referenceDataService;

    public ReferenceDataController(
            ReferenceDataService referenceDataService
    ) {
        this.referenceDataService = referenceDataService;
    }

    @GetMapping("/systems")
    public List<Map<String, Object>> getSystems() {
        return referenceDataService.getSystems();
    }

    @GetMapping("/request-types")
    public List<Map<String, Object>> getRequestTypes() {
        return referenceDataService.getRequestTypes();
    }

    @GetMapping("/user-types")
    public List<Map<String, Object>> getUserTypes() {
        return referenceDataService.getUserTypes();
    }

    @GetMapping("/access-types")
    public List<Map<String, Object>> getAccessTypes() {
        return referenceDataService.getAccessTypes();
    }

    @GetMapping("/people")
    public List<Map<String, Object>> getPeople() {
        return referenceDataService.getPeople();
    }
}