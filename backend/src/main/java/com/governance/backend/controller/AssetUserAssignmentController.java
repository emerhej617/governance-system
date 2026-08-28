package com.governance.backend.controller;

import com.governance.backend.service.AssetUserAssignmentService;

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

import java.time.LocalDate;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/asset-user-assignment")
@CrossOrigin(origins = "http://localhost:5173")
public class AssetUserAssignmentController {

    private final AssetUserAssignmentService service;


    public AssetUserAssignmentController(
            AssetUserAssignmentService service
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
            @RequestBody CreateAssetUserAssignmentRequest request
    ) {

        return service.createRecord(
                request.assetTag(),
                request.deviceDescription(),
                request.assignedUser(),
                request.department(),
                request.assignmentDate()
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

    public record CreateAssetUserAssignmentRequest(
            String assetTag,
            String deviceDescription,
            String assignedUser,
            String department,
            LocalDate assignmentDate
    ) {
    }
}