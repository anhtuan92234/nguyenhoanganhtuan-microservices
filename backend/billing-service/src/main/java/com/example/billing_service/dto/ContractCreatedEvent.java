package com.example.billing_service.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ContractCreatedEvent(
        Long contractId,
        String contractCode,
        Long roomId,
        String roomNumber,
        Long primaryTenantId,
        BigDecimal monthlyRent,
        BigDecimal depositAmount,
        LocalDate startDate,
        LocalDate endDate
) {}