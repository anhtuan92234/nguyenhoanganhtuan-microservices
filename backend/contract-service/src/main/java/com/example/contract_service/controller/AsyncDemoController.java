package com.example.contract_service.controller;

import com.example.contract_service.dto.ContractEmailEvent;
import com.example.contract_service.messaging.EmailProducer;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/demo")
public class AsyncDemoController {

    private final EmailProducer emailProducer;

    public AsyncDemoController(EmailProducer emailProducer) {
        this.emailProducer = emailProducer;
    }

    @PostMapping("/order")
    public String createOrder() throws InterruptedException {
        System.out.println("Bắt đầu đặt hàng / lập hợp đồng");
        System.out.println("Request Thread: " + Thread.currentThread().getName());
        Thread.sleep(1000);
        System.out.println("Lưu thông tin thành công");
        emailProducer.sendMessage("Gửi Email xác nhận đơn hàng");
        System.out.println("Trả Response cho Client");
        return "Đặt hàng thành công";
    }

    @PostMapping("/order-json")
    public String createOrderJson(@Valid @RequestBody ContractEmailEvent event) throws InterruptedException {
        System.out.println("Bắt đầu xử lý yêu cầu gửi thông báo JSON");
        Thread.sleep(1000);
        emailProducer.sendJsonMessage(event);
        System.out.println("Trả Response cho Client");
        return "Đã gửi Message JSON vào RabbitMQ thành công";
    }
}