package com.example.billing_service.repository;

import com.example.billing_service.entity.Invoice;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    boolean existsByContractId(Long contractId);
    List<Invoice> findByContractCodeContainingIgnoreCase(String contractCode);
    Optional<Invoice> findByContractId(Long contractId);
}