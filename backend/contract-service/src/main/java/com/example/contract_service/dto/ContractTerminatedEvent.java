package com.example.contract_service.dto;

public record ContractTerminatedEvent(
        Long contractId,
        String contractCode,
        Long roomId,
        String roomNumber,
        Long primaryTenantId,
        String reason
) {}