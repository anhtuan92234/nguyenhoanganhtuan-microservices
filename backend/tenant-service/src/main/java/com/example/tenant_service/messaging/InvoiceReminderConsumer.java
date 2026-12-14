package com.example.tenant_service.messaging;

import com.example.tenant_service.config.TenantRabbitMQConfig;
import com.example.tenant_service.dto.InvoiceReminderEvent;
import com.example.tenant_service.entity.Tenant;
import com.example.tenant_service.repository.TenantRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class InvoiceReminderConsumer {
    private static final Logger log = LoggerFactory.getLogger(InvoiceReminderConsumer.class);
    private final TenantRepository tenantRepository;

    public InvoiceReminderConsumer(TenantRepository tenantRepository) {
        this.tenantRepository = tenantRepository;
    }

    @RabbitListener(queues = TenantRabbitMQConfig.INVOICE_REMINDER_QUEUE)
    public void receiveInvoiceReminder(InvoiceReminderEvent event) {
        log.info("========== NHẬN THÔNG BÁO HÓA ĐƠN ==========");
        log.info("Mã hóa đơn: {}", event.invoiceCode());
        log.info("Mã hợp đồng: {}", event.contractCode());
        log.info("Số phòng: {}", event.roomNumber());
        log.info("Số tiền: {}", event.totalAmount());
        log.info("Ngày đến hạn: {}", event.dueDate());
        log.info("Trạng thái: {}", event.status());

        Tenant tenant = tenantRepository.findById(event.tenantId()).orElse(null);
        if (tenant == null) {
            log.warn("Không tìm thấy khách thuê có ID: {}",event.tenantId());
            return;
        }

        log.info("Khách thuê: {}", tenant.getFullName());
        log.info("Số điện thoại: {}", tenant.getPhone());
        log.info("Email: {}", tenant.getEmail());
        log.info("Nội dung thông báo: {}", event.message());
        log.info("Đã tiếp nhận thông báo hóa đơn cho khách thuê {}",tenant.getTenantCode());
    }
}
