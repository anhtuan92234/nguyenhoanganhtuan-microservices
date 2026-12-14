package com.example.tenant_service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record TenantRequest(
    @NotBlank(message = "Mã khách thuê không được để trống")
    @Size(max = 30, message = "Mã khách thuê tối đa 30 ký tự")
    String tenantCode,
    
    @NotBlank(message = "Họ tên khách thuê không được để trống")
    @Size(max = 120, message = "Họ tên tối đa 120 ký tự")
    String fullName,
    
    @NotBlank(message = "Số điện thoại không được để trống")
    @Pattern(regexp = "^[0-9]{9,15}$", message = "Số điện thoại chỉ gồm 9-15 chữ số")
    String phone,
    
    @Email(message = "Email không hợp lệ")
    String email,

    @NotBlank(message = "Số CCCD/CMND không được để trống")
    @Pattern(regexp = "^[0-9]{9,12}$", message = "Số CCCD/CMND gồm 9-12 chữ số")
    String idCardNumber,

    String hometown,
    LocalDate dateOfBirth,
    LocalDate moveInDate,
    String status,
    String notes
) {}