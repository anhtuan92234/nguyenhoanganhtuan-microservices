package com.example.contract_service.dto;

import java.math.BigDecimal;

public record RoomResponse(
        Long id,
        String roomNumber,
        BigDecimal monthlyPrice,
        BigDecimal depositAmount,
        Double area,
        String status,
        Long buildingId,
        String buildingName,
        Long roomTypeId,
        String roomTypeName
) {}