package com.example.billing_service.service;

import com.example.billing_service.dto.ContractCreatedEvent;
import com.example.billing_service.entity.Invoice;
import com.example.billing_service.repository.InvoiceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;

    public InvoiceService(InvoiceRepository invoiceRepository) {
        this.invoiceRepository = invoiceRepository;
    }

    @Transactional
    public Invoice createInitialInvoiceFromContract(ContractCreatedEvent event) {
        if (event == null || event.contractId() == null || event.monthlyRent() == null) {
            throw new IllegalArgumentException("Dữ liệu sự kiện tạo hợp đồng không hợp lệ");
        }
        if (event.monthlyRent().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Giá thuê hàng tháng phải lớn hơn 0");
        }
        if (invoiceRepository.existsByContractId(event.contractId())) {
            return invoiceRepository.findByContractId(event.contractId()).orElseThrow();
        }

        BigDecimal deposit = event.depositAmount() != null ? event.depositAmount() : BigDecimal.ZERO;
        BigDecimal total = event.monthlyRent().add(deposit);

        Invoice invoice = new Invoice();
        invoice.setInvoiceCode("INV-" + event.contractCode());
        invoice.setContractId(event.contractId());
        invoice.setContractCode(event.contractCode());
        invoice.setRoomId(event.roomId());
        invoice.setRoomNumber(event.roomNumber());
        invoice.setTenantId(event.primaryTenantId() != null ? event.primaryTenantId() : 0L);
        invoice.setMonthlyRent(event.monthlyRent());
        invoice.setDepositAmount(deposit);
        invoice.setTotalAmount(total);
        invoice.setDueDate(event.startDate() != null ? event.startDate().plusDays(7) : LocalDate.now().plusDays(7));
        invoice.setStatus("UNPAID");

        Invoice saved = invoiceRepository.save(invoice);
        System.out.println("Billing Consumer - Đã tạo hóa đơn " + saved.getInvoiceCode() + " | Tổng tiền: " + saved.getTotalAmount());
        return saved;
    }

    public List<Invoice> getAll(String contractCode) {
        if (contractCode != null && !contractCode.isBlank()) {
            return invoiceRepository.findByContractCodeContainingIgnoreCase(contractCode.trim());
        }
        return invoiceRepository.findAll();
    }
}