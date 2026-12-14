package com.example.tenant_service.repository;

import com.example.tenant_service.entity.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TenantRepository extends JpaRepository<Tenant, Long> {
    boolean existsByTenantCodeIgnoreCase(String tenantCode);
    boolean existsByIdCardNumber(String idCardNumber);
    @Query("""
        SELECT t FROM Tenant t
        WHERE (:status IS NULL OR :status = '' OR UPPER(t.status) = UPPER(:status))
        AND (:keyword IS NULL OR :keyword = ''
        OR LOWER(t.fullName) LIKE LOWER(CONCAT('%', :keyword, '%'))
        OR LOWER(t.tenantCode) LIKE LOWER(CONCAT('%', :keyword, '%'))
        OR t.phone LIKE CONCAT('%', :keyword, '%')
        OR t.idCardNumber LIKE CONCAT('%', :keyword, '%'))""")
    List<Tenant> search(@Param("keyword") String keyword, @Param("status") String status);
}