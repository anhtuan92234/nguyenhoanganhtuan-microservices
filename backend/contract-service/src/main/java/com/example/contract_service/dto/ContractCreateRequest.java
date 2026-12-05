package com.example.contract_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import java.math.BigDecimal;
import java.time.LocalDate;

public record ContractCreateRequest(
        @NotBlank(message = "Mã hợp đồng không được để trống")
        String contractCode,

        @NotNull(message = "ID phòng không được để trống")
        @Positive(message = "ID phòng phải lớn hơn 0")
        Long roomId,

        @NotNull(message = "ID khách thuê chính không được để trống")
        @Positive(message = "ID khách thuê chính phải lớn hơn 0")
        Long primaryTenantId,

        @NotNull(message = "Ngày bắt đầu không được để trống")
        LocalDate startDate,

        @NotNull(message = "Ngày kết thúc không được để trống")
        LocalDate endDate,

        @NotNull(message = "Tiền đặt cọc không được để trống")
        @PositiveOrZero(message = "Tiền đặt cọc không được âm")
        BigDecimal depositAmount,

        String notes
) {}