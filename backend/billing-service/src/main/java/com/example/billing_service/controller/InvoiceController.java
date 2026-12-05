package com.example.billing_service.controller;

import com.example.billing_service.entity.Invoice;
import com.example.billing_service.service.InvoiceService;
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
}