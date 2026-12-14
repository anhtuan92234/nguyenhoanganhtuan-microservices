package com.example.contract_service.messaging;

import com.example.contract_service.config.RentalRabbitMQConfig;
import com.example.contract_service.dto.ContractCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.core.MessageDeliveryMode;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;
import com.example.contract_service.dto.ContractTerminatedEvent;

@Component
public class ContractEventProducer {
    private static final Logger log = LoggerFactory.getLogger(ContractEventProducer.class);
    private final RabbitTemplate rabbitTemplate;

    public ContractEventProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void publishContractCreated(ContractCreatedEvent event) {
        if (event == null || event.contractId() == null) {
            throw new IllegalArgumentException("Sự kiện tạo hợp đồng không hợp lệ");
        }
        rabbitTemplate.convertAndSend(RentalRabbitMQConfig.EXCHANGE_NAME, RentalRabbitMQConfig.ROUTING_KEY,event,message -> {
            message.getMessageProperties().setDeliveryMode(MessageDeliveryMode.PERSISTENT);
            message.getMessageProperties().setHeader("eventType", "CONTRACT_CREATED");
            
            return message;
        });
        log.info("Đã gửi sự kiện tạo hợp đồng: {}",
        event.contractCode());
    }
    
    public void publishContractTerminated(ContractTerminatedEvent event) {
        rabbitTemplate.convertAndSend(RentalRabbitMQConfig.EXCHANGE_NAME,RentalRabbitMQConfig.TERMINATED_ROUTING_KEY,event);
        System.out.println("Producer - Published ["+ RentalRabbitMQConfig.TERMINATED_ROUTING_KEY+"] cho hop dong: "
        + event.contractCode()
    );
}
}