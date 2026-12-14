package com.example.billing_service.messaging;

import com.example.billing_service.config.BillingRabbitMQConfig;
import com.example.billing_service.dto.InvoiceReminderEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class InvoiceReminderProducer {
    public static final String REMINDER_ROUTING_KEY = "invoice.reminder";

    private final RabbitTemplate rabbitTemplate;

    public InvoiceReminderProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publishReminder(InvoiceReminderEvent event) {
        rabbitTemplate.convertAndSend(
            BillingRabbitMQConfig.EXCHANGE_NAME,
            REMINDER_ROUTING_KEY,
            event
        );
    }
}