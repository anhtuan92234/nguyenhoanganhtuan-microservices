package com.example.contract_service.messaging;

import com.example.contract_service.config.RabbitMQConfig;
import com.example.contract_service.dto.ContractEmailEvent;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class EmailProducer {

    private final RabbitTemplate rabbitTemplate;

    public EmailProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendMessage(String message) {
        rabbitTemplate.convertAndSend(RabbitMQConfig.QUEUE_NAME, message);
        System.out.println("Producer - Đã gọi gửi Message: " + message);
    }

    public void sendJsonMessage(ContractEmailEvent event) {
        rabbitTemplate.convertAndSend(RabbitMQConfig.JSON_QUEUE_NAME, event);
        System.out.println("Producer - Đã gọi gửi JSON Message cho hợp đồng: " + event.contractCode());
    }
}