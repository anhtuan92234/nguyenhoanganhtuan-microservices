package com.example.tenant_service.messaging;

import com.example.tenant_service.config.TenantRabbitMQConfig;
import com.example.tenant_service.dto.ContractExpiringEvent;
import com.example.tenant_service.entity.Tenant;
import com.example.tenant_service.repository.TenantRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class ContractExpiringConsumer {
    private static final Logger log = LoggerFactory.getLogger(ContractExpiringConsumer.class);
    private final TenantRepository tenantRepository;

    public ContractExpiringConsumer(TenantRepository tenantRepository) {
        this.tenantRepository = tenantRepository;
    }

    @RabbitListener(queues = TenantRabbitMQConfig.CONTRACT_EXPIRING_QUEUE)
    public void receiveContractExpiring(ContractExpiringEvent event) {
        log.info("========== NHẬN CẢNH BÁO HỢP ĐỒNG ==========");
        log.info("Mã hợp đồng: {}", event.contractCode());
        log.info("Ngày hết hạn: {}", event.endDate());
        log.info("Số ngày còn lại: {}", event.daysRemaining());

        Tenant tenant = tenantRepository.findById(event.tenantId()).orElse(null);
        if (tenant == null) {
            log.warn("Không tìm thấy khách thuê có ID: {}",event.tenantId());
            return;
        }

        log.info("Khách thuê: {}", tenant.getFullName());
        log.info("Số điện thoại: {}", tenant.getPhone());
        log.info("Email: {}", tenant.getEmail());
        log.info("Nội dung cảnh báo: {}", event.message());
        log.info("Đã tiếp nhận cảnh báo hợp đồng cho khách thuê {}",
        tenant.getTenantCode());
    }
}
