package com.example.billing_service.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record InvoiceReminderEvent(
        Long invoiceId,
        String invoiceCode,
        Long contractId,
        String contractCode,
        Long tenantId,
        Long roomId,
        String roomNumber,
        BigDecimal totalAmount,
        LocalDate dueDate,
        String status,
        String message
) {}