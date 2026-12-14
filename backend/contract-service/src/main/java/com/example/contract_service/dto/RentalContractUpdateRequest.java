package com.example.contract_service.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record RentalContractUpdateRequest(
    @NotBlank(message="Mã hợp đồng không được để trống") 
    @Size(max=50, message="Mã hợp đồng tối đa 50 ký tự") String contractCode,

    @NotNull(message="ID phòng không được để trống") 
    @Positive(message="ID phòng phải lớn hơn 0") Long roomId,

    @NotNull(message="ID người thuê chính không được để trống") 
    @Positive(message="ID người thuê chính phải lớn hơn 0") Long primaryTenantId,

    @NotNull(message="Ngày bắt đầu không được để trống") LocalDate startDate,
    @NotNull(message="Ngày kết thúc không được để trống") LocalDate endDate,

    @NotNull(message="Tiền thuê không được để trống") 
    @Positive(message="Tiền thuê phải lớn hơn 0") BigDecimal monthlyRent,

    @NotNull(message="Tiền đặt cọc không được để trống") 
    @PositiveOrZero(message="Tiền đặt cọc không được âm") BigDecimal depositAmount,

    @NotNull(message="Tổng tiền không được để trống") 
    @PositiveOrZero(message="Tổng tiền không được âm") BigDecimal totalAmount,
    @Size(max=30, message="Trạng thái tối đa 30 ký tự") String status,
    @Size(max=500, message="Ghi chú tối đa 500 ký tự") String notes) { }