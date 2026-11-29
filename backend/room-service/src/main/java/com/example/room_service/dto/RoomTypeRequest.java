package com.example.room_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RoomTypeRequest(
        @NotBlank(message = "Tên loại phòng không được để trống")
        @Size(max = 100, message = "Tên loại phòng tối đa 100 ký tự")
        String name,

        @Size(max = 255, message = "Tiện ích tối đa 255 ký tự")
        String amenities,

        @Size(max = 500, message = "Mô tả tối đa 500 ký tự")
        String description
) {}