package com.example.room_service.dto;

import com.example.room_service.entity.RoomImage;

public record RoomImageResponse(Long id, String imageUrl, Boolean isThumbnail, Long roomId) {
    public static RoomImageResponse from(RoomImage image) {
        return new RoomImageResponse(image.getId(), image.getImageUrl(), image.getIsThumbnail(),
        image.getRoom() == null ? null : image.getRoom().getId());
    }
}