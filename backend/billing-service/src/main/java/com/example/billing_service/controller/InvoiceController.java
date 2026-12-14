package com.example.billing_service.controller;

import com.example.billing_service.dto.PaymentRequest;
import com.example.billing_service.entity.Invoice;
import com.example.billing_service.service.InvoiceService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:5173")
public class InvoiceController {
    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @GetMapping
    public List<Invoice> getAll(@RequestParam(required = false) String contractCode) {
        return invoiceService.getAll(contractCode);
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<Invoice> payInvoice(@PathVariable Long id,@Valid @RequestBody PaymentRequest request) {
        Invoice invoice = invoiceService.payInvoice(id,request.amount());
        return ResponseEntity.ok(invoice);
    }
}