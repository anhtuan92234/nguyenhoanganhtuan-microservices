package com.example.contract_service.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ContractResponse(
        Long id,
        String contractCode,
        Long roomId,
        String roomNumber,
        String buildingName,
        Long primaryTenantId,
        LocalDate startDate,
        LocalDate endDate,
        BigDecimal monthlyRent,
        BigDecimal depositAmount,
        BigDecimal totalAmount,
        String status,
        String notes
) {}