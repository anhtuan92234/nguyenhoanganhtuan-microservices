package com.example.room_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record RoomImageRequest(
    @NotBlank(message="URL hình ảnh không được để trống") 
    @Size(max=500, message="URL hình ảnh tối đa 500 ký tự") String imageUrl,
    Boolean isThumbnail,
    @NotNull(message="ID phòng không được để trống") 
    @Positive(message="ID phòng phải lớn hơn 0") Long roomId) { }
