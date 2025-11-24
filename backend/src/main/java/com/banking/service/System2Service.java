package com.banking.service;

import com.banking.dto.System2Request;
import com.banking.dto.TransactionResponse;
import com.banking.entity.Card;
import com.banking.entity.TransactionLog;
import com.banking.repository.CardRepository;
import com.banking.repository.TransactionLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class System2Service {
    
    private final CardRepository cardRepository;
    private final TransactionLogRepository transactionLogRepository;
    
    @Transactional
    public TransactionResponse processTransaction(System2Request request) {
        log.info("System2: Processing transaction for card: {}", maskCardNumber(request.getCardNumber()));
        
        // Validate card exists
        Card card = cardRepository.findByCardNumber(request.getCardNumber())
            .orElse(null);
        
        if (card == null) {
            log.warn("System2: Card not found: {}", maskCardNumber(request.getCardNumber()));
            logTransaction(request.getCardNumber(), request.getType(), request.getAmount(), 
                         "FAILED", "Card not found");
            return new TransactionResponse(false, "Card not found", null, 
                                          request.getCardNumber(), request.getType(), request.getAmount());
        }
        
        // Validate PIN - compare hashed PIN
        if (!card.getPinHash().equals(request.getHashedPin())) {
            log.warn("System2: Invalid PIN for card: {}", maskCardNumber(request.getCardNumber()));
            logTransaction(request.getCardNumber(), request.getType(), request.getAmount(), 
                         "FAILED", "Invalid PIN");
            return new TransactionResponse(false, "Invalid PIN", card.getBalance().doubleValue(), 
                                          request.getCardNumber(), request.getType(), request.getAmount());
        }
        
        // Process transaction
        BigDecimal currentBalance = card.getBalance();
        BigDecimal amount = BigDecimal.valueOf(request.getAmount());
        BigDecimal newBalance;
        
        if ("withdraw".equalsIgnoreCase(request.getType())) {
            // Check sufficient balance
            if (currentBalance.compareTo(amount) < 0) {
                log.warn("System2: Insufficient balance for card: {}. Current: {}, Requested: {}", 
                        request.getCardNumber(), currentBalance, amount);
                logTransaction(request.getCardNumber(), request.getType(), request.getAmount(), 
                             "FAILED", "Insufficient balance");
                return new TransactionResponse(false, "Insufficient balance", 
                                              currentBalance.doubleValue(), 
                                              request.getCardNumber(), request.getType(), request.getAmount());
            }
            newBalance = currentBalance.subtract(amount);
        } else if ("topup".equalsIgnoreCase(request.getType())) {
            newBalance = currentBalance.add(amount);
        } else {
            log.error("System2: Invalid transaction type: {}", request.getType());
            logTransaction(request.getCardNumber(), request.getType(), request.getAmount(), 
                         "FAILED", "Invalid transaction type");
            return new TransactionResponse(false, "Invalid transaction type", 
                                          currentBalance.doubleValue(), 
                                          request.getCardNumber(), request.getType(), request.getAmount());
        }
        
        // Update balance
        card.setBalance(newBalance);
        cardRepository.save(card);
        
        log.info("System2: Transaction successful. Card: {}, Type: {}, Amount: {}, New Balance: {}", 
                maskCardNumber(request.getCardNumber()), request.getType(), amount, newBalance);
        
        String successMessage = String.format("%s successful. New balance: %.2f", 
                                             request.getType().toUpperCase(), newBalance.doubleValue());
        logTransaction(request.getCardNumber(), request.getType(), request.getAmount(), 
                     "SUCCESS", successMessage);
        
        return new TransactionResponse(true, successMessage, newBalance.doubleValue(), 
                                      request.getCardNumber(), request.getType(), request.getAmount());
    }
    
    private void logTransaction(String cardNumber, String type, Double amount, 
                               String status, String responseMessage) {
        TransactionLog log = new TransactionLog();
        log.setCardNumber(cardNumber);
        log.setType(type);
        log.setAmount(BigDecimal.valueOf(amount));
        log.setStatus(status);
        log.setTimestamp(LocalDateTime.now());
        log.setResponseMessage(responseMessage);
        transactionLogRepository.save(log);
    }
    
    public Card getCardByNumber(String cardNumber) {
        return cardRepository.findByCardNumber(cardNumber).orElse(null);
    }
    
    private String maskCardNumber(String cardNumber) {
        if (cardNumber == null || cardNumber.length() < 4) {
            return "****";
        }
        return "****" + cardNumber.substring(cardNumber.length() - 4);
    }
}

