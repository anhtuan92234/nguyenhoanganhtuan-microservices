package com.example.billing_service.messaging;

import com.example.billing_service.config.BillingRabbitMQConfig;
import com.example.billing_service.dto.PaymentCompletedEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class PaymentEventProducer {

    private final RabbitTemplate rabbitTemplate;

    public PaymentEventProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publishPaymentCompleted(PaymentCompletedEvent event) {
        rabbitTemplate.convertAndSend(
            BillingRabbitMQConfig.EXCHANGE_NAME,
            BillingRabbitMQConfig.PAYMENT_ROUTING_KEY,
            event
        );
    }
}