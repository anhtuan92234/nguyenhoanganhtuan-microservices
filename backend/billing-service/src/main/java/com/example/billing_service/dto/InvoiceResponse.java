package com.example.billing_service.dto;

import com.example.billing_service.entity.Invoice;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record InvoiceResponse(Long id, String invoiceCode, Long contractId, String contractCode,
    Long roomId, String roomNumber, Long tenantId, BigDecimal monthlyRent,
    BigDecimal depositAmount, BigDecimal totalAmount, LocalDate dueDate, String status, LocalDateTime createdAt) {
        public static InvoiceResponse from(Invoice invoice) {
            return new InvoiceResponse(invoice.getId(), invoice.getInvoiceCode(), invoice.getContractId(),
            invoice.getContractCode(), invoice.getRoomId(), invoice.getRoomNumber(), invoice.getTenantId(),
            invoice.getMonthlyRent(), invoice.getDepositAmount(), invoice.getTotalAmount(),
            invoice.getDueDate(), invoice.getStatus(), invoice.getCreatedAt());
    }
}
