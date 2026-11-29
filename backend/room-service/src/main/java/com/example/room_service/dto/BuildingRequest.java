package com.example.room_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record BuildingRequest(
        @NotBlank(message = "Tên khu trọ/tòa nhà không được để trống")
        @Size(max = 120, message = "Tên khu trọ tối đa 120 ký tự")
        String name,

        @NotBlank(message = "Địa chỉ không được để trống")
        @Size(max = 255, message = "Địa chỉ tối đa 255 ký tự")
        String address,

        @Size(max = 500, message = "Mô tả tối đa 500 ký tự")
        String description,

        @Pattern(regexp = "ACTIVE|INACTIVE", message = "Trạng thái chỉ nhận ACTIVE hoặc INACTIVE")
        String status
) {}