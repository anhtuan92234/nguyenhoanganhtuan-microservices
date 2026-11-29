package com.example.room_service.dto;

public record BuildingResponse(
        Long id,
        String name,
        String address,
        String description,
        String status
) {}