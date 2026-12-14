package com.example.contract_service.messaging;

import com.example.contract_service.config.RentalRabbitMQConfig;
import com.example.contract_service.dto.ContractExpiringEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class ContractExpiringProducer {
    public static final String EXPIRING_ROUTING_KEY = "contract.expiring";
    private final RabbitTemplate rabbitTemplate;

    public ContractExpiringProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publishContractExpiring(ContractExpiringEvent event) {
        rabbitTemplate.convertAndSend(
            RentalRabbitMQConfig.EXCHANGE_NAME,
            EXPIRING_ROUTING_KEY,
            event
        );
    }
}