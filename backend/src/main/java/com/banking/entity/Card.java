package com.banking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "CARD")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Card {
    @Id
    @Column(name = "card_number", length = 16)
    private String cardNumber;
    
    @Column(name = "pin_hash", nullable = false)
    private String pinHash;
    
    @Column(name = "balance", nullable = false, precision = 19, scale = 2)
    private BigDecimal balance;
    
    @Column(name = "customer_id", nullable = false)
    private String customerId;
}

