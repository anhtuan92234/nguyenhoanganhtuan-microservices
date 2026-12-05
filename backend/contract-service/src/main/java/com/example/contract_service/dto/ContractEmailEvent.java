package com.example.contract_service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

public record ContractEmailEvent(
        @NotBlank(message = "Mã hợp đồng không được để trống")
        String contractCode,

        @NotBlank(message = "Số phòng không được để trống")
        String roomNumber,

        @NotBlank(message = "Tên khách thuê không được để trống")
        String tenantName,

        @NotBlank(message = "Email khách thuê không được để trống")
        @Email(message = "Định dạng email không hợp lệ")
        String tenantEmail,

        @NotNull(message = "Giá thuê hàng tháng không được để trống")
        @Positive(message = "Giá thuê phải lớn hơn 0")
        BigDecimal monthlyRent
) {}