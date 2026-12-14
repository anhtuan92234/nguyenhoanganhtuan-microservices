package com.example.billing_service.repository;

import com.example.billing_service.entity.Invoice;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    boolean existsByContractId(Long contractId);
    List<Invoice> findByContractCodeContainingIgnoreCase(String contractCode);
    Optional<Invoice> findByContractId(Long contractId);
    List<Invoice> findByStatusIgnoreCaseAndDueDateLessThanEqual(String status,LocalDate date);
}