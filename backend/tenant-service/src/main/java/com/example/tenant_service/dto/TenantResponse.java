package com.example.tenant_service.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record TenantResponse(
    Long id,
    String tenantCode,
    String fullName,
    String phone,
    String email,
    String idCardNumber,
    String hometown,
    LocalDate dateOfBirth,
    LocalDate moveInDate,
    String status,
    String notes,
    LocalDateTime createdAt
) {}