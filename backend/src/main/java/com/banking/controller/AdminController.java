package com.banking.controller;

import com.banking.entity.TransactionLog;
import com.banking.repository.TransactionLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {
    
    private final TransactionLogRepository transactionLogRepository;
    
    @GetMapping("/transactions")
    public ResponseEntity<List<TransactionLog>> getAllTransactions(
            @RequestParam(required = false) String cardNumber,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        
        List<TransactionLog> transactions = transactionLogRepository.findWithFilters(
            cardNumber, type, startDate, endDate
        );
        
        return ResponseEntity.ok(transactions);
    }
}

