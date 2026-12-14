package com.example.contract_service.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record ContractTenantRequest(
    @NotNull(message="ID hợp đồng không được để trống") @Positive(message="ID hợp đồng phải lớn hơn 0") Long contractId,
    @NotNull(message="ID khách thuê không được để trống") @Positive(message="ID khách thuê phải lớn hơn 0") Long tenantId,
    @NotBlank(message="Họ tên người ở không được để trống") @Size(max=120) String fullName,
    @Size(max=20) String idCardNumber,
    Boolean isPrimaryHolder,
    LocalDate joinedDate) { }
