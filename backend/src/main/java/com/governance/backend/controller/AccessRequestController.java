package com.governance.backend.controller;

import com.governance.backend.entity.AccessRequest;
import com.governance.backend.service.AccessRequestService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/access-requests")
@CrossOrigin(origins = "http://localhost:5173")
public class AccessRequestController {

    private final AccessRequestService accessRequestService;

    public AccessRequestController(
            AccessRequestService accessRequestService
    ) {
        this.accessRequestService = accessRequestService;
    }

    @GetMapping
    public List<AccessRequest> getAllRequests() {
        return accessRequestService.getAllRequests();
    }

    @GetMapping("/{id}")
    public AccessRequest getRequestById(
            @PathVariable Long id
    ) {
        return accessRequestService.getRequestById(id);
    }

    @PostMapping
    public AccessRequest createRequest(
            @RequestBody AccessRequest accessRequest
    ) {
        return accessRequestService.createRequest(accessRequest);
    }
}