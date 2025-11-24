package com.banking.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class TransactionRequest {
    
    @NotBlank(message = "Card number is required")
    @Pattern(regexp = "^[0-9]{16}$", message = "Card number must be exactly 16 digits")
    private String cardNumber;
    
    @NotBlank(message = "PIN is required")
    @Pattern(regexp = "^[0-9]{4}$", message = "PIN must be exactly 4 digits")
    private String pin;
    
    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    @DecimalMax(value = "1000000.00", message = "Amount cannot exceed 1,000,000.00")
    private Double amount;
    
    @NotBlank(message = "Transaction type is required")
    @Pattern(regexp = "^(withdraw|topup)$", flags = Pattern.Flag.CASE_INSENSITIVE, 
             message = "Transaction type must be either 'withdraw' or 'topup'")
    private String type;
}
