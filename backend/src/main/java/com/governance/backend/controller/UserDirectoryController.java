package com.governance.backend.controller;

import com.governance.backend.service.UserDirectoryService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/user-directory")
@CrossOrigin(origins = "http://localhost:5173")
public class UserDirectoryController {

    private final UserDirectoryService userDirectoryService;


    public UserDirectoryController(
            UserDirectoryService userDirectoryService
    ) {

        this.userDirectoryService =
                userDirectoryService;
    }


    // =====================================================
    // GET ALL USERS
    //
    // GET:
    // /api/user-directory
    // =====================================================

    @GetMapping
    public List<Map<String, Object>>
    getAllUsers() {

        return userDirectoryService
                .getAllUsers();
    }


    // =====================================================
    // LOOKUP ONE USER
    //
    // GET:
    // /api/user-directory/lookup
    // ?systemUsername=user@email.com
    // =====================================================

    @GetMapping("/lookup")
    public Map<String, Object>
    lookupUser(
            @RequestParam
            String systemUsername
    ) {

        return userDirectoryService
                .getUserByUsername(
                        systemUsername
                );
    }
}