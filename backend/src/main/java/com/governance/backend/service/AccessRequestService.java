package com.governance.backend.service;

import com.governance.backend.entity.AccessRequest;
import com.governance.backend.repository.AccessRequestRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AccessRequestService {

    private final AccessRequestRepository accessRequestRepository;

    public AccessRequestService(
            AccessRequestRepository accessRequestRepository
    ) {
        this.accessRequestRepository = accessRequestRepository;
    }

    public List<AccessRequest> getAllRequests() {
        return accessRequestRepository.findAllByOrderByCreatedAtDesc();
    }

    public AccessRequest getRequestById(Long id) {
        return accessRequestRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Access request not found"
                        )
                );
    }

    public AccessRequest createRequest(
            AccessRequest accessRequest
    ) {

        if (
                accessRequest.getRequestStatus() == null ||
                accessRequest.getRequestStatus().isBlank()
        ) {
            accessRequest.setRequestStatus("DRAFT");
        }

        return accessRequestRepository.save(accessRequest);
    }
}