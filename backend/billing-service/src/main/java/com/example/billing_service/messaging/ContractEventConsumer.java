package com.example.billing_service.messaging;

import com.example.billing_service.config.BillingRabbitMQConfig;
import com.example.billing_service.dto.ContractCreatedEvent;
import com.example.billing_service.service.InvoiceService;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class ContractEventConsumer {

    private final InvoiceService invoiceService;

    public ContractEventConsumer(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @RabbitListener(queues = BillingRabbitMQConfig.QUEUE_NAME)
    public void receiveContractCreated(ContractCreatedEvent event) {
        System.out.println("Consumer Thread: " + Thread.currentThread().getName() + " | Nhận sự kiện: " + event);
        invoiceService.createInitialInvoiceFromContract(event);
    }
}