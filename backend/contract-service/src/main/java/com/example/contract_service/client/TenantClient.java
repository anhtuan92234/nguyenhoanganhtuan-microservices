package com.example.contract_service.client;

import com.example.contract_service.exception.RemoteServiceException;
import com.example.contract_service.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;

@Component
public class TenantClient {
    private final RestClient restClient;

    public TenantClient(RestClient.Builder builder,@Value("${services.tenant.url}") String tenantServiceUrl) {
        this.restClient = builder
        .baseUrl(tenantServiceUrl)
        .build();
    }

    public TenantInfo getTenantById(Long tenantId) {
        if (tenantId == null || tenantId <= 0) {
            throw new IllegalArgumentException("ID khách thuê không hợp lệ");
        }
        try {
            TenantInfo tenant = restClient.get()
            .uri("/api/tenants/{id}", tenantId)
            .retrieve()
            .body(TenantInfo.class);
            
            if (tenant == null || tenant.id() == null) {
                throw new RemoteServiceException("Dữ liệu khách thuê không hợp lệ");
            }

            return tenant;
        } catch (HttpClientErrorException.NotFound ex) {
            throw new ResourceNotFoundException("Không tìm thấy khách thuê ID: " + tenantId);
        } catch (ResourceAccessException ex) {
            throw new RemoteServiceException("Tenant Service hiện không phản hồi");
        } catch (ResourceNotFoundException | RemoteServiceException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new RemoteServiceException("Lỗi khi kiểm tra thông tin khách thuê");
        }
    }

    public record TenantInfo(
            Long id,
            String fullName,
            String status
    ) {}
}
