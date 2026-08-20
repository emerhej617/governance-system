package com.governance.backend.repository;

import com.governance.backend.entity.GovernanceSystem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GovernanceSystemRepository
        extends JpaRepository<GovernanceSystem, Long> {
}
