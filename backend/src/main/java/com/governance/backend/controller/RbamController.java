package com.governance.backend.controller;

import com.governance.backend.service.RbamService;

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
@RequestMapping("/api/rbam")
@CrossOrigin(origins = "http://localhost:5173")
public class RbamController {

    private final RbamService rbamService;


    public RbamController(
            RbamService rbamService
    ) {
        this.rbamService =
                rbamService;
    }


    // =====================================================
    // GET COMPLETE VISIBLE RBAM TABLE
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllRoles() {

        return rbamService.getAllRoles();
    }


    // =====================================================
    // GET ONE VISIBLE RBAM ROLE
    // =====================================================

    @GetMapping("/{roleId}")
    public Map<String, Object>
    getRoleById(
            @PathVariable Long roleId
    ) {

        return rbamService.getRoleById(
                roleId
        );
    }


    // =====================================================
    // CREATE NEW RBAM ROLE
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object>
    createRole(
            @RequestBody CreateRoleRequest request
    ) {

        Long roleId =
                rbamService.createRole(
                        request.roleName(),
                        request.privilegeNames(),
                        request.jobFunctionNames(),
                        request.conflictNames()
                );


        return rbamService.getRoleById(
                roleId
        );
    }


    // =====================================================
    // REMOVE ROLE
    //
    // Sets active = false.
    // This keeps historical relationships intact.
    // =====================================================

    @DeleteMapping("/{roleId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeRole(
            @PathVariable Long roleId
    ) {

        rbamService.removeRole(
                roleId
        );
    }


    // =====================================================
    // ACTIVE D365 ROLES
    // =====================================================

    @GetMapping("/options/roles")
    public List<Map<String, Object>>
    getActiveD365Roles() {

        return rbamService.getActiveD365Roles();
    }


    // =====================================================
    // CREATE ROLE REQUEST BODY
    // =====================================================

    public record CreateRoleRequest(

            String roleName,

            List<String> privilegeNames,

            List<String> jobFunctionNames,

            List<String> conflictNames

    ) {
    }
}