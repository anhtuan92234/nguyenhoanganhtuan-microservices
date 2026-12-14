package com.example.tenant_service.service;

import com.example.tenant_service.dto.TenantRequest;
import com.example.tenant_service.dto.TenantResponse;
import com.example.tenant_service.entity.Tenant;
import com.example.tenant_service.exception.ResourceNotFoundException;
import com.example.tenant_service.repository.TenantRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class TenantService {
    private final TenantRepository repository;

    public TenantService(TenantRepository repository) {
        this.repository = repository;
    }

    public List<TenantResponse> getAll(String keyword, String status) {
        return repository.search(keyword, status).stream().map(this::toResponse).toList();
    }

    public TenantResponse getById(Long id) {
        Tenant tenant = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách thuê với ID: " + id));
        return toResponse(tenant);
    }

    @Transactional
    public TenantResponse create(TenantRequest request) {
        if (repository.existsByTenantCodeIgnoreCase(request.tenantCode().trim())) {
            throw new IllegalArgumentException("Mã khách thuê đã tồn tại");
        }
        if (repository.existsByIdCardNumber(request.idCardNumber().trim())) {
            throw new IllegalArgumentException("Số CCCD/CMND đã được sử dụng");
        }

        validateTenantDates(request.dateOfBirth(), request.moveInDate());
        Tenant tenant = new Tenant();
        tenant.setTenantCode(request.tenantCode().trim());
        tenant.setFullName(request.fullName().trim());
        tenant.setPhone(request.phone().trim());
        tenant.setEmail(request.email() != null ? request.email().trim() : null);
        tenant.setIdCardNumber(request.idCardNumber().trim());
        tenant.setHometown(request.hometown());
        tenant.setDateOfBirth(request.dateOfBirth());
        tenant.setMoveInDate(request.moveInDate());
        tenant.setStatus(request.status() != null && !request.status().isBlank() ? request.status().trim().toUpperCase() : "ACTIVE");
        tenant.setNotes(request.notes());

        return toResponse(repository.save(tenant));
    }

    @Transactional
    public TenantResponse update(Long id, TenantRequest request) {
        Tenant existing = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách thuê với ID: " + id));

        validateTenantDates(request.dateOfBirth(), request.moveInDate());
        existing.setFullName(request.fullName().trim());
        existing.setPhone(request.phone().trim());
        existing.setEmail(request.email() != null ? request.email().trim() : null);
        existing.setHometown(request.hometown());
        existing.setDateOfBirth(request.dateOfBirth());
        existing.setMoveInDate(request.moveInDate());
        if (request.status() != null && !request.status().isBlank()) {
            existing.setStatus(request.status().trim().toUpperCase());
        }
        existing.setNotes(request.notes());

        return toResponse(repository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        Tenant existing = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách thuê với ID: " + id));
        repository.delete(existing);
    }

    private void validateTenantDates(java.time.LocalDate dateOfBirth, java.time.LocalDate moveInDate) {
        java.time.LocalDate today = java.time.LocalDate.now();
        if (dateOfBirth != null && dateOfBirth.isAfter(today))
            throw new IllegalArgumentException("Ngày sinh không được ở trong tương lai");
        if (moveInDate != null && moveInDate.isAfter(today.plusYears(2)))
            throw new IllegalArgumentException("Ngày chuyển vào không hợp lệ");
        if (dateOfBirth != null && moveInDate != null && moveInDate.isBefore(dateOfBirth))
            throw new IllegalArgumentException("Ngày chuyển vào phải sau ngày sinh");
    }

    private TenantResponse toResponse(Tenant t) {
        return new TenantResponse(
            t.getId(),
            t.getTenantCode(),
            t.getFullName(),
            t.getPhone(),
            t.getEmail(),
            t.getIdCardNumber(),
            t.getHometown(),
            t.getDateOfBirth(),
            t.getMoveInDate(),
            t.getStatus(),
            t.getNotes(),
            t.getCreatedAt()
        );
    }
}