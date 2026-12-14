package com.example.billing_service.messaging;

import com.example.billing_service.config.BillingRabbitMQConfig;
import com.example.billing_service.dto.ContractCreatedEvent;
import com.example.billing_service.service.InvoiceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class ContractEventConsumer {
    private static final Logger log = LoggerFactory.getLogger(ContractEventConsumer.class);
    private final InvoiceService invoiceService;

    public ContractEventConsumer(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @RabbitListener(queues = BillingRabbitMQConfig.QUEUE_NAME)
    public void receiveContractCreated(ContractCreatedEvent event) {
        if (event == null || event.contractId() == null) {
            throw new IllegalArgumentException("Message tạo hợp đồng không hợp lệ");
        }
        log.info("Nhận sự kiện tạo hợp đồng: {}",
        event.contractCode());

        // Lỗi sẽ được chuyển cho cơ chế retry của RabbitMQ listener.
        // Chỉ khi xử lý thành công, Message mới được ACK.
        invoiceService.createInitialInvoiceFromContract(event);
        log.info("Đã xử lý sự kiện hợp đồng: {}",
        event.contractCode());
    }
}