package com.example.contract_service.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record ContractRequest(
        @NotBlank(message = "Mã hợp đồng không được để trống")
        @Size(max = 50, message = "Mã hợp đồng tối đa 50 ký tự")
        String contractCode,

        @NotNull(message = "ID phòng không được để trống")
        @Positive(message = "ID phòng phải lớn hơn 0")
        Long roomId,

        @NotNull(message = "ID người thuê chính không được để trống")
        @Positive(message = "ID người thuê chính phải lớn hơn 0")
        Long primaryTenantId,

        @NotNull(message = "Ngày bắt đầu thuê không được để trống")
        LocalDate startDate,

        @NotNull(message = "Ngày kết thúc hợp đồng không được để trống")
        LocalDate endDate,

        @PositiveOrZero(message = "Tiền đặt cọc phải lớn hơn hoặc bằng 0")
        BigDecimal depositAmount,

        @Size(max = 500, message = "Ghi chú tối đa 500 ký tự")
        String notes,

        @NotEmpty(message = "Hợp đồng phải có ít nhất một người ở")
        List<@NotNull @Valid ContractOccupantRequest> occupants
) {}