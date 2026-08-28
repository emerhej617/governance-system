package com.governance.backend.controller;

import com.governance.backend.service.SystemScopeService;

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
@RequestMapping("/api/system-scope")
@CrossOrigin(origins = "http://localhost:5173")
public class SystemScopeController {

    private final SystemScopeService
            systemScopeService;


    public SystemScopeController(
            SystemScopeService systemScopeService
    ) {

        this.systemScopeService =
                systemScopeService;
    }


    // =====================================================
    // GET ALL
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllScopes() {

        return systemScopeService
                .getAllScopes();
    }


    // =====================================================
    // SYSTEM OPTIONS
    // =====================================================

    @GetMapping("/systems")
    public List<Map<String, Object>>
    getSystems() {

        return systemScopeService
                .getSystems();
    }


    // =====================================================
    // ENVIRONMENT OPTIONS
    // =====================================================

    @GetMapping("/environments")
    public List<Map<String, Object>>
    getEnvironments() {

        return systemScopeService
                .getEnvironments();
    }


    // =====================================================
    // CREATE
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object>
    createScope(
            @RequestBody
            CreateScopeRequest request
    ) {

        Long id =
                systemScopeService
                        .createScope(
                                request.systemId(),
                                request.scope(),
                                request.environmentId()
                        );


        return systemScopeService
                .getScopeById(
                        id
                );
    }


    // =====================================================
    // REMOVE
    // =====================================================

    @DeleteMapping("/{systemScopeId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeScope(
            @PathVariable
            Long systemScopeId
    ) {

        systemScopeService
                .removeScope(
                        systemScopeId
                );
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record CreateScopeRequest(

            Long systemId,

            String scope,

            Long environmentId

    ) {
    }
}