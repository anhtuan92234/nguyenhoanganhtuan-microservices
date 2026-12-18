package com.example.billing_service.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.ResourceAccessException;

@Component
public class ContractClient {
    private final RestClient restClient;

    public ContractClient(RestClient.Builder builder,
        @Value("${services.contract.url:http://localhost:8082}")
        String contractUrl) {
            this.restClient = builder
            .baseUrl(contractUrl)
            .build();
        }

    public ContractInfo getContract(Long contractId) {
        try {ContractInfo contract = restClient.get()
            .uri("/api/contracts/{id}", contractId)
            .retrieve()
            .body(ContractInfo.class);
            
            if (contract == null || contract.id() == null) {
                throw new IllegalArgumentException("Thông tin hợp đồng không hợp lệ");
            }
            return contract;

        } catch (ResourceAccessException ex) {
            throw new IllegalStateException("Contract Service hiện không phản hồi");
        } catch (IllegalStateException ex) {
            // Load Balancer không tìm thấy instance nào của contract-service
            throw new IllegalStateException("Contract Service hiện không phản hồi");
        } catch (RestClientException ex) {
            throw new IllegalArgumentException("Không tìm thấy hoặc không thể kiểm tra hợp đồng");
        }
    }

    public record ContractInfo(
            Long id,
            String contractCode,
            String status,
            Long roomId,
            Long primaryTenantId
    ) {}
}