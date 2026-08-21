package com.governance.backend.controller;

import com.governance.backend.entity.GovernanceSystem;
import com.governance.backend.service.GovernanceSystemService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/systems")
@CrossOrigin(origins = "http://localhost:5173")
public class GovernanceSystemController {

    private final GovernanceSystemService governanceSystemService;

    public GovernanceSystemController(
            GovernanceSystemService governanceSystemService
    ) {
        this.governanceSystemService = governanceSystemService;
    }

    @GetMapping
    public List<GovernanceSystem> getAllSystems() {
        return governanceSystemService.getAllSystems();
    }

    @PostMapping
    public GovernanceSystem createSystem(
            @RequestBody GovernanceSystem governanceSystem
    ) {
        return governanceSystemService.createSystem(governanceSystem);
    }
}