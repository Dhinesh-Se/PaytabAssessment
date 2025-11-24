package com.banking.service;

import com.banking.dto.System2Request;
import com.banking.dto.TransactionRequest;
import com.banking.dto.TransactionResponse;
import com.banking.util.PinHashUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class System1Service {
    
    private final System2Service system2Service;
    
    public TransactionResponse processTransaction(TransactionRequest request) {
        log.info("System1: Received transaction request for card: {}", maskCardNumber(request.getCardNumber()));
        
        // Validate card number starts with '4'
        if (!request.getCardNumber().startsWith("4")) {
            log.warn("System1: Card range not supported: {}", maskCardNumber(request.getCardNumber()));
            return new TransactionResponse(false, "Card range not supported", null, 
                                          request.getCardNumber(), request.getType(), request.getAmount());
        }
        
        // Hash PIN using SHA-256 (PIN + card number as salt)
        String hashedPin = PinHashUtil.hashPin(request.getPin(), request.getCardNumber());
        log.debug("System1: PIN hashed successfully for card: {}", maskCardNumber(request.getCardNumber()));
        
        // Forward to System 2
        System2Request system2Request = new System2Request();
        system2Request.setCardNumber(request.getCardNumber());
        system2Request.setHashedPin(hashedPin);
        system2Request.setAmount(request.getAmount());
        system2Request.setType(request.getType());
        
        log.info("System1: Forwarding request to System2");
        
        try {
            TransactionResponse result = system2Service.processTransaction(system2Request);
            log.info("System1: Received response from System2. Success: {}", result.isSuccess());
            return result;
        } catch (Exception e) {
            log.error("System1: Error calling System2", e);
            return new TransactionResponse(false, "Error processing transaction: " + e.getMessage(), 
                                          null, request.getCardNumber(), request.getType(), request.getAmount());
        }
    }
    
    private String maskCardNumber(String cardNumber) {
        if (cardNumber == null || cardNumber.length() < 4) {
            return "****";
        }
        return "****" + cardNumber.substring(cardNumber.length() - 4);
    }
}
