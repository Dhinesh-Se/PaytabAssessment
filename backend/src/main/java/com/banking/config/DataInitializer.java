package com.banking.config;

import com.banking.entity.Card;
import com.banking.entity.User;
import com.banking.repository.CardRepository;
import com.banking.repository.UserRepository;
import com.banking.util.PinHashUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final CardRepository cardRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        // Initialize users if not exists
        if (userRepository.count() == 0) {
            log.info("Initializing users...");
            
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("password123"));
            admin.setRole("SUPER_ADMIN");
            userRepository.save(admin);
            
            User customer1 = new User();
            customer1.setUsername("customer1");
            customer1.setPassword(passwordEncoder.encode("password123"));
            customer1.setRole("CUSTOMER");
            userRepository.save(customer1);
            
            log.info("Users initialized");
        }
        
        // Initialize cards if not exists
        if (cardRepository.count() == 0) {
            log.info("Initializing cards...");
            
            // Card 1: PIN = 1234
            Card card1 = new Card();
            card1.setCardNumber("4123456789123456");
            String pin1 = "1234";
            card1.setPinHash(PinHashUtil.hashPin(pin1, card1.getCardNumber()));
            card1.setBalance(new BigDecimal("1000.00"));
            card1.setCustomerId("customer1");
            cardRepository.save(card1);
            
            // Card 2: PIN = 1234
            Card card2 = new Card();
            card2.setCardNumber("4123456789123457");
            String pin2 = "1234";
            card2.setPinHash(PinHashUtil.hashPin(pin2, card2.getCardNumber()));
            card2.setBalance(new BigDecimal("500.00"));
            card2.setCustomerId("customer1");
            cardRepository.save(card2);
            
            log.info("Cards initialized");
            log.info("Sample card: 4123456789123456, PIN: 1234, Balance: 1000.00");
        }
    }
}

