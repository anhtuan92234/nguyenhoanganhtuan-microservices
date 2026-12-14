package com.example.contract_service.dto;

import com.example.contract_service.entity.ContractTenant;
import java.time.LocalDate;

public record ContractTenantResponse(Long id, Long contractId, Long tenantId, String fullName,
    String idCardNumber, Boolean isPrimaryHolder, LocalDate joinedDate) {
        public static ContractTenantResponse from(ContractTenant t) {
            return new ContractTenantResponse(t.getId(), t.getContract().getId(), t.getTenantId(),
            t.getFullName(), t.getIdCardNumber(), t.getIsPrimaryHolder(), t.getJoinedDate());
        }
    }
