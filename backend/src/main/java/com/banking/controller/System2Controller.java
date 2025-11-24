package com.banking.controller;

import com.banking.dto.System2Request;
import com.banking.dto.TransactionResponse;
import com.banking.service.System2Service;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/system2")
@RequiredArgsConstructor
public class System2Controller {
    
    private final System2Service system2Service;
    
    @PostMapping("/process")
    public ResponseEntity<TransactionResponse> processTransaction(
            @Valid @RequestBody System2Request request) {
        TransactionResponse response = system2Service.processTransaction(request);
        return ResponseEntity.ok(response);
    }
}

