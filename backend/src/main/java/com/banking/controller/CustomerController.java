package com.banking.controller;

import com.banking.entity.Card;
import com.banking.entity.TransactionLog;
import com.banking.repository.CardRepository;
import com.banking.repository.TransactionLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/customer")
@RequiredArgsConstructor
public class CustomerController {
    
    private final CardRepository cardRepository;
    private final TransactionLogRepository transactionLogRepository;
    
    @GetMapping("/cards")
    public ResponseEntity<List<Card>> getCustomerCards(Authentication authentication) {
        String username = authentication.getName();
        List<Card> cards = cardRepository.findByCustomerId(username);
        // Don't expose PIN hash to frontend
        cards.forEach(card -> card.setPinHash("***"));
        return ResponseEntity.ok(cards);
    }
    
    @GetMapping("/balance")
    public ResponseEntity<Double> getBalance(Authentication authentication) {
        String username = authentication.getName();
        List<Card> cards = cardRepository.findByCustomerId(username);
        if (cards.isEmpty()) {
            return ResponseEntity.ok(0.0);
        }
        // Return balance of first card (or sum if multiple)
        double totalBalance = cards.stream()
            .mapToDouble(card -> card.getBalance().doubleValue())
            .sum();
        return ResponseEntity.ok(totalBalance);
    }
    
    @GetMapping("/transactions")
    public ResponseEntity<List<TransactionLog>> getTransactions(Authentication authentication) {
        String username = authentication.getName();
        List<Card> cards = cardRepository.findByCustomerId(username);
        List<String> cardNumbers = cards.stream()
            .map(Card::getCardNumber)
            .toList();
        
        List<TransactionLog> transactions = cardNumbers.stream()
            .flatMap(cardNumber -> transactionLogRepository.findByCardNumber(cardNumber).stream())
            .sorted((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()))
            .toList();
        
        return ResponseEntity.ok(transactions);
    }
}

