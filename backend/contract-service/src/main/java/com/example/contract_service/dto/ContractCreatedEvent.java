package com.example.contract_service.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

public record ContractCreatedEvent(
        @NotNull
        @Positive
        Long contractId,

        @NotBlank
        String contractCode,

        @NotNull
        @Positive
        Long roomId,

        @NotBlank
        String roomNumber,

        @NotNull
        @Positive
        Long primaryTenantId,

        @NotNull
        @Positive
        BigDecimal monthlyRent,

        @NotNull
        @PositiveOrZero
        BigDecimal depositAmount,

        @NotNull
        LocalDate startDate,

        @NotNull
        LocalDate endDate

) {}
