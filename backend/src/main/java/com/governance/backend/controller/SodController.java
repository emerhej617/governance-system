package com.governance.backend.controller;

import com.governance.backend.service.SodService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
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
@RequestMapping("/api/sod")
@CrossOrigin(origins = "http://localhost:5173")
public class SodController {

    private final SodService sodService;

    public SodController(
            SodService sodService
    ) {
        this.sodService = sodService;
    }


    // =====================================================
    // GET SoD MATRIX
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllConflicts() {

        return sodService.getAllConflicts();
    }


    // =====================================================
    // GET ONE CONFLICT
    // =====================================================

    @GetMapping("/{conflictId}")
    public Map<String, Object>
    getConflictById(
            @PathVariable Long conflictId
    ) {

        return sodService.getConflictById(
                conflictId
        );
    }


    // =====================================================
    // ADD CONFLICT
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object>
    createConflict(
            @RequestBody
            CreateConflictRequest request
    ) {

        Long conflictId =
                sodService.createConflict(
                        request.functionA(),
                        request.functionB(),
                        request.riskIfCombined()
                );

        return sodService.getConflictById(
                conflictId
        );
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record CreateConflictRequest(

            String functionA,

            String functionB,

            String riskIfCombined

    ) {
    }
}