package com.example.contract_service.messaging;

import com.example.contract_service.config.RabbitMQConfig;
import com.example.contract_service.dto.ContractEmailEvent;
import com.example.contract_service.service.EmailService;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class EmailConsumer {

    private final EmailService emailService;

    public EmailConsumer(EmailService emailService) {
        this.emailService = emailService;
    }

    @RabbitListener(queues = RabbitMQConfig.QUEUE_NAME)
    public void receiveMessage(String message) throws InterruptedException {
        System.out.println("Consumer - Nhận Message: " + message);
        System.out.println("Consumer Thread: " + Thread.currentThread().getName());
        emailService.sendEmail();
    }

    @RabbitListener(queues = RabbitMQConfig.JSON_QUEUE_NAME)
    public void receiveJsonMessage(ContractEmailEvent event) throws InterruptedException {
        System.out.println("Consumer - Nhận JSON Message:");
        System.out.println("  + Hợp đồng: " + event.contractCode() + " | Phòng: " + event.roomNumber());
        System.out.println("  + Khách thuê: " + event.tenantName() + " (" + event.tenantEmail() + ")");
        System.out.println("  + Giá thuê: " + event.monthlyRent());
        System.out.println("Consumer Thread: " + Thread.currentThread().getName());
        emailService.sendEmail();
    }
}