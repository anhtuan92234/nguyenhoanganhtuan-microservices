package com.example.contract_service.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentCompletedEvent(
        Long invoiceId,
        String invoiceCode,
        Long contractId,
        String contractCode,
        BigDecimal amount,
        LocalDateTime paidAt
) {}