package com.example.contract_service.controller;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

@RestController
@RequestMapping("/api/test")
public class TestController {

    private final RestClient restClient;

    public TestController(@LoadBalanced RestClient.Builder builder) {
        this.restClient = builder.build();
    }

    @GetMapping("/room")
    public String testRoom() {
        return restClient.get()
                .uri("http://room-service/api/rooms/instance")
                .retrieve()
                .body(String.class);
    }
}