package com.governance.backend.controller;

import com.governance.backend.service.SecurityIncidentService;

import org.springframework.http.HttpStatus;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/security-incidents")
@CrossOrigin(
        origins = "http://localhost:5173"
)
public class SecurityIncidentController {

    private final SecurityIncidentService
            securityIncidentService;


    public SecurityIncidentController(
            SecurityIncidentService
                    securityIncidentService
    ) {

        this.securityIncidentService =
                securityIncidentService;
    }


    // =====================================================
    // GET ALL ACTIVE INCIDENTS
    //
    // GET /api/security-incidents
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllIncidents() {

        return securityIncidentService
                .getAllIncidents();
    }


    // =====================================================
    // GET ONE
    //
    // GET /api/security-incidents/{id}
    // =====================================================

    @GetMapping("/{incidentId}")
    public Map<String, Object>
    getIncidentById(
            @PathVariable
            Long incidentId
    ) {

        return securityIncidentService
                .getIncidentById(
                        incidentId
                );
    }


    // =====================================================
    // CREATE
    //
    // POST /api/security-incidents
    // =====================================================

    @PostMapping
    @ResponseStatus(
            HttpStatus.CREATED
    )
    public Map<String, Object>
    createIncident(
            @RequestBody
            CreateSecurityIncidentRequest
                    request
    ) {

        return securityIncidentService
                .createIncident(
                        request.incidentReference(),
                        request.incidentDate(),
                        request.incidentTime(),
                        request.description(),
                        request.affectedSystems(),
                        request.severity(),
                        request.responsibleOfficer(),
                        request.rootCause(),
                        request.correctiveActionsTaken(),
                        request.resolutionSignOff()
                );
    }


    // =====================================================
    // REMOVE
    //
    // PUT /api/security-incidents/{id}/remove
    //
    // DOES NOT DELETE THE DATABASE ROW
    // =====================================================

    @PutMapping("/{incidentId}/remove")
    @ResponseStatus(
            HttpStatus.NO_CONTENT
    )
    public void removeIncident(
            @PathVariable
            Long incidentId
    ) {

        securityIncidentService
                .removeIncident(
                        incidentId
                );
    }


    // =====================================================
    // CREATE REQUEST BODY
    // =====================================================

    public record CreateSecurityIncidentRequest(

            String incidentReference,

            String incidentDate,

            String incidentTime,

            String description,

            List<String> affectedSystems,

            String severity,

            String responsibleOfficer,

            String rootCause,

            String correctiveActionsTaken,

            String resolutionSignOff

    ) {
    }
}