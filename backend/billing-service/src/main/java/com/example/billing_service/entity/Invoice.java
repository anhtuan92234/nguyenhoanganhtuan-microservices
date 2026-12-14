package com.example.billing_service.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "invoices")
public class Invoice {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String invoiceCode;

    @Column(nullable = false, unique = true)
    private Long contractId;

    @Column(nullable = false, length = 50)
    private String contractCode;

    @Column(nullable = false)
    private Long roomId;

    @Column(nullable = false, length = 50)
    private String roomNumber;

    @Column(nullable = false)
    private Long tenantId;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal monthlyRent;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal depositAmount;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal totalAmount;

    @Column(nullable = false)
    private LocalDate dueDate;

    @Column(nullable = false, length = 30)
    private String status = "UNPAID";

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "paid_at")
    private LocalDateTime paidAt;

    @Column(name = "last_reminder_date")
    private LocalDate lastReminderDate;

    public Long getId() {
        return id; 
    }
    public void setId(Long id) { 
        this.id = id; 
    }

    public String getInvoiceCode() { 
        return invoiceCode; 
    }
    public void setInvoiceCode(String invoiceCode) { 
        this.invoiceCode = invoiceCode; 
    }

    public Long getContractId() { 
        return contractId; 
    }
    public void setContractId(Long contractId) {
        this.contractId = contractId; 
    }

    public String getContractCode() { 
        return contractCode; 
    }
    public void setContractCode(String contractCode) { 
        this.contractCode = contractCode; 
    }

    public Long getRoomId() { 
        return roomId; 
    }
    public void setRoomId(Long roomId) { 
        this.roomId = roomId; 
    }

    public String getRoomNumber() { 
        return roomNumber; 
    }
    public void setRoomNumber(String roomNumber) { 
        this.roomNumber = roomNumber; 
    }

    public Long getTenantId() { 
        return tenantId; 
    }
    public void setTenantId(Long tenantId) { 
        this.tenantId = tenantId; 
    }

    public BigDecimal getMonthlyRent() { 
        return monthlyRent; 
    }
    public void setMonthlyRent(BigDecimal monthlyRent) { 
        this.monthlyRent = monthlyRent; 
    }

    public BigDecimal getDepositAmount() { 
        return depositAmount; 
    }
    public void setDepositAmount(BigDecimal depositAmount) { 
        this.depositAmount = depositAmount; 
    }

    public BigDecimal getTotalAmount() { 
        return totalAmount; 
    }
    public void setTotalAmount(BigDecimal totalAmount) { 
        this.totalAmount = totalAmount; 
    }

    public LocalDate getDueDate() { 
        return dueDate; 
    }
    public void setDueDate(LocalDate dueDate) { 
        this.dueDate = dueDate; 
    }

    public String getStatus() { 
        return status; 
    }
    public void setStatus(String status) { 
        this.status = status; 
    }

    public LocalDateTime getCreatedAt() { 
        return createdAt; 
    }
    public void setCreatedAt(LocalDateTime createdAt) { 
        this.createdAt = createdAt; 
    }

    public LocalDateTime getPaidAt() {
        return paidAt;
    }
    public void setPaidAt(LocalDateTime paidAt) {
        this.paidAt = paidAt;
    }

    public LocalDate getLastReminderDate() {
        return lastReminderDate;
    }
    public void setLastReminderDate(LocalDate lastReminderDate) {
        this.lastReminderDate = lastReminderDate;
    }
}