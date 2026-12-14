package com.example.billing_service.service;

import com.example.billing_service.client.ContractClient;
import com.example.billing_service.dto.ContractCreatedEvent;
import com.example.billing_service.dto.PaymentCompletedEvent;
import com.example.billing_service.entity.Invoice;
import com.example.billing_service.messaging.PaymentEventProducer;
import com.example.billing_service.repository.InvoiceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class InvoiceService {
    private final InvoiceRepository invoiceRepository;
    private final ContractClient contractClient;
    private final PaymentEventProducer paymentEventProducer;

    public InvoiceService(InvoiceRepository invoiceRepository, ContractClient contractClient, PaymentEventProducer paymentEventProducer) {
        this.invoiceRepository = invoiceRepository;
        this.contractClient = contractClient;
        this.paymentEventProducer = paymentEventProducer;
    }

    @Transactional
    public Invoice createInitialInvoiceFromContract(ContractCreatedEvent event) {
        if (event == null
            || event.contractId() == null
            || event.contractId() <= 0
            || event.contractCode() == null
            || event.contractCode().isBlank()
            || event.roomId() == null
            || event.roomId() <= 0
            || event.roomNumber() == null
            || event.roomNumber().isBlank()
            || event.primaryTenantId() == null
            || event.primaryTenantId() <= 0
            || event.monthlyRent() == null
            || event.monthlyRent().compareTo(BigDecimal.ZERO) <= 0
            || event.startDate() == null
            || event.endDate() == null
            || event.endDate().isBefore(event.startDate())) {
            
            throw new IllegalArgumentException("Dữ liệu sự kiện tạo hóa đơn không hợp lệ");
        }

        if (event.depositAmount() != null && event.depositAmount().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Tiền đặt cọc không được âm");
        }

        Invoice existing = invoiceRepository.findByContractId(event.contractId()).orElse(null);
        if (existing != null) {
            return existing;
        }

        BigDecimal deposit = event.depositAmount() != null ? event.depositAmount() : BigDecimal.ZERO;
        BigDecimal total = event.monthlyRent().add(deposit);

        Invoice invoice = new Invoice();
        invoice.setInvoiceCode("INV-" + event.contractCode());
        invoice.setContractId(event.contractId());
        invoice.setContractCode(event.contractCode());
        invoice.setRoomId(event.roomId());
        invoice.setRoomNumber(event.roomNumber());
        invoice.setTenantId(event.primaryTenantId());
        invoice.setMonthlyRent(event.monthlyRent());
        invoice.setDepositAmount(deposit);
        invoice.setTotalAmount(total);
        invoice.setDueDate(event.startDate().plusDays(7));
        invoice.setStatus("UNPAID");

        return invoiceRepository.save(invoice);
    }

    // NGHIỆP VỤ THANH TOÁN HÓA ĐƠN
    @Transactional
    public Invoice payInvoice(Long invoiceId, BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Số tiền thanh toán không hợp lệ");
        }

        // 1. Tìm hóa đơn
        Invoice invoice = invoiceRepository.findById(invoiceId)
        .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy hóa đơn ID: " + invoiceId));

        // 2. Kiểm tra trạng thái hóa đơn
        if (!"UNPAID".equalsIgnoreCase(invoice.getStatus())) {
            throw new IllegalStateException("Hóa đơn đã được thanh toán hoặc không hợp lệ");
        }

        // 3. RestClient kiểm tra hợp đồng
        ContractClient.ContractInfo contract = contractClient.getContract(invoice.getContractId());

        if (!"ACTIVE".equalsIgnoreCase(contract.status())) {
            throw new IllegalStateException("Hợp đồng không còn hoạt động");
        }

        // 4. Kiểm tra số tiền
        if (amount.compareTo(invoice.getTotalAmount()) != 0) {
            throw new IllegalArgumentException("Số tiền thanh toán không khớp với hóa đơn. "
            + "Số tiền cần thanh toán: "
            + invoice.getTotalAmount());
        }

        // 5. Cập nhật hóa đơn
        LocalDateTime paidAt = LocalDateTime.now();
        invoice.setStatus("PAID");
        invoice.setPaidAt(paidAt);
        Invoice savedInvoice = invoiceRepository.save(invoice);

        // 6. Gửi sự kiện thanh toán thành công qua RabbitMQ
        PaymentCompletedEvent event = new PaymentCompletedEvent(
            savedInvoice.getId(),
            savedInvoice.getInvoiceCode(),
            savedInvoice.getContractId(),
            savedInvoice.getContractCode(),
            savedInvoice.getTotalAmount(),
            paidAt
        );
        paymentEventProducer.publishPaymentCompleted(event);

        return savedInvoice;
    }

    public List<Invoice> getAll(String contractCode) {
        if (contractCode != null && !contractCode.isBlank()) {
            return invoiceRepository.findByContractCodeContainingIgnoreCase(contractCode.trim());
        }
        return invoiceRepository.findAll();
    }
}