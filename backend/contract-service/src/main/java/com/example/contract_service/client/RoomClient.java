package com.example.contract_service.client;

import com.example.contract_service.dto.RoomResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class RoomClient {

    private final RestClient restClient;

    public RoomClient(RestClient.Builder builder,@Value("${services.room.url}") String roomServiceUrl) {
        this.restClient = builder
                .baseUrl(roomServiceUrl)
                .build();
    }

    public RoomResponse getById(Long id) {
        return restClient.get()
                .uri("/api/rooms/{id}", id)
                .retrieve()
                .body(RoomResponse.class);
    }
}