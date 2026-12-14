package com.example.contract_service.dto;

import com.example.contract_service.entity.ContractExtension;
import java.math.BigDecimal;
import java.time.LocalDate;

public record ContractExtensionResponse(Long id, Long contractId, LocalDate newEndDate, 
    BigDecimal newMonthlyRent, LocalDate extendedDate, String reason) {
        public static ContractExtensionResponse from(ContractExtension e) {
            return new ContractExtensionResponse(e.getId(), e.getContract().getId(), e.getNewEndDate(),
            e.getNewMonthlyRent(), e.getExtendedDate(), e.getReason());
        }
    }