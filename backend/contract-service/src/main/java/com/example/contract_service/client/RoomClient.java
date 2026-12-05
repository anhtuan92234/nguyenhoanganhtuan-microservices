package com.example.contract_service.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;

@Component
public class RoomClient {
    private final RestClient restClient;

    public RoomClient(@Value("${room.service.url:http://localhost:8081}") String roomServiceUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(roomServiceUrl)
                .build();
    }

    public RoomInfo getRoomById(Long roomId) {
        return restClient.get()
                .uri("/api/rooms/{id}", roomId)
                .retrieve()
                .body(RoomInfo.class);
    }

    public record RoomInfo(
            Long id,
            String roomNumber,
            BigDecimal monthlyPrice,
            BigDecimal depositAmount,
            String status,
            Long buildingId,
            String buildingName
    ) {}
}