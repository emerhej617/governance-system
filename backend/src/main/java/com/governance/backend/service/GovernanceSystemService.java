package com.governance.backend.service;

import com.governance.backend.entity.GovernanceSystem;
import com.governance.backend.repository.GovernanceSystemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GovernanceSystemService {

    private final GovernanceSystemRepository governanceSystemRepository;

    public GovernanceSystemService(
            GovernanceSystemRepository governanceSystemRepository
    ) {
        this.governanceSystemRepository = governanceSystemRepository;
    }

    public List<GovernanceSystem> getAllSystems() {
        return governanceSystemRepository.findAll();
    }

    public GovernanceSystem createSystem(
            GovernanceSystem governanceSystem
    ) {
        return governanceSystemRepository.save(governanceSystem);
    }
}