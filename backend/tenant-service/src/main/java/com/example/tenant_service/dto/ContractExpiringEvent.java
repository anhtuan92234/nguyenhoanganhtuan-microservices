package com.example.tenant_service.dto;

import java.time.LocalDate;

public record ContractExpiringEvent(
        Long contractId,
        String contractCode,
        Long tenantId,
        Long roomId,
        LocalDate endDate,
        long daysRemaining,
        String message
) {}
