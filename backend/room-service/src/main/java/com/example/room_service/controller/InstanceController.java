package com.example.room_service.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/rooms")
public class InstanceController {
    @Value("${server.port}")
    private String port;

    @GetMapping("/instance")
    public String getInstance() {
        return "Room Service - Port: " + port;
    }
}