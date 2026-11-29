package com.example.contract_service.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record ContractOccupantRequest(
        @NotNull(message = "ID người thuê không được để trống")
        @Positive(message = "ID người thuê phải lớn hơn 0")
        Long tenantId,

        @NotBlank(message = "Họ tên người ở không được để trống")
        @Size(max = 120, message = "Họ tên tối đa 120 ký tự")
        String fullName,

        @Size(max = 20, message = "Số CCCD tối đa 20 ký tự")
        String idCardNumber,

        Boolean isPrimaryHolder,

        LocalDate joinedDate
) {}