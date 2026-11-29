package com.example.room_service.dto;

public record RoomTypeResponse(
        Long id,
        String name,
        String amenities,
        String description
) {}