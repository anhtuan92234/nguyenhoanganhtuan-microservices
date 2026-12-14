package com.example.contract_service.dto;

import com.example.contract_service.entity.RentalContract;
import java.math.BigDecimal;
import java.time.LocalDate;

public record RentalContractResponse(Long id, String contractCode, Long roomId, Long primaryTenantId,
    LocalDate startDate, LocalDate endDate, BigDecimal monthlyRent, BigDecimal depositAmount,
    BigDecimal totalAmount, String status, String notes) {
        public static RentalContractResponse from(RentalContract c) {
            return new RentalContractResponse(c.getId(), c.getContractCode(), c.getRoomId(), c.getPrimaryTenantId(),
            c.getStartDate(), c.getEndDate(), c.getMonthlyRent(), c.getDepositAmount(),
            c.getTotalAmount(), c.getStatus(), c.getNotes());
        }
    }