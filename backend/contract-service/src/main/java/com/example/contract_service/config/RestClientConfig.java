package com.example.contract_service.config;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {
    @Bean
    @LoadBalanced
    public RestClient.Builder restClientBuilder() {
        return RestClient.builder();
    }

    @Bean
    public RestClient roomRestClient(
        @LoadBalanced RestClient.Builder builder,
        @Value("${services.room.url}") String roomServiceUrl,
        @Value("${services.room.connect-timeout:3000}") int connectTimeout,
        @Value("${services.room.read-timeout:5000}") int readTimeout) {
            SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
            factory.setConnectTimeout(Duration.ofMillis(connectTimeout));
            factory.setReadTimeout(Duration.ofMillis(readTimeout));

            return builder.clone().baseUrl(roomServiceUrl).requestFactory(factory).build();
        }
}