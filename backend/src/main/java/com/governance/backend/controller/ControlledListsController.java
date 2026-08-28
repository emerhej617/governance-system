package com.governance.backend.controller;

import com.governance.backend.service.ControlledListsService;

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

import java.util.Map;


@RestController
@RequestMapping("/api/controlled-lists")
@CrossOrigin(origins = "http://localhost:5173")
public class ControlledListsController {

    private final ControlledListsService
            controlledListsService;


    public ControlledListsController(
            ControlledListsService
                    controlledListsService
    ) {

        this.controlledListsService =
                controlledListsService;
    }


    // =====================================================
    // GET CONTROLLED LISTS
    // =====================================================

    @GetMapping
    public Map<String, Object>
    getControlledLists() {

        return controlledListsService
                .getControlledLists();
    }


    // =====================================================
    // ADD VALUE
    // =====================================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object>
    addValue(
            @RequestBody
            AddControlledValueRequest request
    ) {

        controlledListsService.addValue(
                request.listType(),
                request.value()
        );


        return controlledListsService
                .getControlledLists();
    }


    // =====================================================
    // REMOVE VALUE
    // =====================================================

    @DeleteMapping("/{listType}/{id}")
    public Map<String, Object>
    removeValue(
            @PathVariable String listType,
            @PathVariable Long id
    ) {

        controlledListsService.removeValue(
                listType,
                id
        );


        return controlledListsService
                .getControlledLists();
    }


    // =====================================================
    // REQUEST BODY
    // =====================================================

    public record AddControlledValueRequest(

            String listType,

            String value

    ) {
    }
}