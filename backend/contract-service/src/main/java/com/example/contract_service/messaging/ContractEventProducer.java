package com.example.contract_service.messaging;

import com.example.contract_service.config.RentalRabbitMQConfig;
import com.example.contract_service.dto.ContractCreatedEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class ContractEventProducer {
    private final RabbitTemplate rabbitTemplate;

    public ContractEventProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publishContractCreated(ContractCreatedEvent event) {
        rabbitTemplate.convertAndSend(
                RentalRabbitMQConfig.EXCHANGE_NAME,
                RentalRabbitMQConfig.ROUTING_KEY,
                event
        );
        System.out.println("Producer - Published [" + RentalRabbitMQConfig.ROUTING_KEY + "] cho HĐ: " + event.contractCode());
    }
}