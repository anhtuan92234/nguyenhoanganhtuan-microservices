package com.example.billing_service.service;

import com.example.billing_service.dto.InvoiceReminderEvent;
import com.example.billing_service.entity.Invoice;
import com.example.billing_service.messaging.InvoiceReminderProducer;
import com.example.billing_service.repository.InvoiceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.ZoneId;
import java.time.LocalDate;
import java.util.List;

@Service
public class InvoiceReminderScheduler {
    private static final Logger log = LoggerFactory.getLogger(InvoiceReminderScheduler.class);
    private final InvoiceRepository invoiceRepository;
    private final InvoiceReminderProducer reminderProducer;

    public InvoiceReminderScheduler(InvoiceRepository invoiceRepository,InvoiceReminderProducer reminderProducer) {
        this.invoiceRepository = invoiceRepository;
        this.reminderProducer = reminderProducer;
    }

    // Chạy lúc 8 giờ sáng mỗi ngày
    @Scheduled(cron = "0 0 8 * * *",zone = "Asia/Ho_Chi_Minh")
    @Transactional
    public void sendInvoiceReminders() {
        LocalDate today = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));
        LocalDate reminderLimit = today.plusDays(3);

        log.info("Bắt đầu kiểm tra hóa đơn cần nhắc thanh toán: {}", today);

        List<Invoice> invoices = invoiceRepository.findByStatusIgnoreCaseAndDueDateLessThanEqual("UNPAID",reminderLimit);
        int sentCount = 0;

        for (Invoice invoice : invoices) {
            // Không gửi nhắc lại trong cùng một ngày
            if (today.equals(invoice.getLastReminderDate())) {
                continue;
            }
            String message;

            if (invoice.getDueDate().isBefore(today)) {
                message = "Hóa đơn " + invoice.getInvoiceCode() + " đã quá hạn thanh toán.";
            } else {
                message = "Hóa đơn " + invoice.getInvoiceCode() + " sắp đến hạn thanh toán.";
            }

            InvoiceReminderEvent event = new InvoiceReminderEvent(
                invoice.getId(),
                invoice.getInvoiceCode(),
                invoice.getContractId(),
                invoice.getContractCode(),
                invoice.getTenantId(),
                invoice.getRoomId(),
                invoice.getRoomNumber(),
                invoice.getTotalAmount(),
                invoice.getDueDate(),
                invoice.getStatus(),
                message
            );
            reminderProducer.publishReminder(event);

            invoice.setLastReminderDate(today);
            invoiceRepository.save(invoice);
            sentCount++;

            log.info("Đã gửi nhắc thanh toán hóa đơn {} cho tenant {}",
            invoice.getInvoiceCode(),
            invoice.getTenantId());
        }
        log.info("Hoàn thành kiểm tra. Số thông báo đã gửi: {}", sentCount);
    }
}