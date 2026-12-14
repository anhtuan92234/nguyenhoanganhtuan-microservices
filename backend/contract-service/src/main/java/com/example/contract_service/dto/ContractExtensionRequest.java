package com.example.contract_service.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record ContractExtensionRequest(
    @NotNull(message="ID hợp đồng không được để trống") @Positive(message="ID hợp đồng phải lớn hơn 0") Long contractId,
    @NotNull(message="Ngày kết thúc mới không được để trống") LocalDate newEndDate,
    @NotNull(message="Giá thuê mới không được để trống") @Positive(message="Giá thuê mới phải lớn hơn 0") BigDecimal newMonthlyRent,
    @NotNull(message="Ngày gia hạn không được để trống") LocalDate extendedDate,
    @Size(max=300, message="Lý do gia hạn tối đa 300 ký tự") String reason) { }
