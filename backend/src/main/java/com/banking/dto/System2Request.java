package com.banking.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class System2Request {
    @NotBlank(message = "Card number is mandatory")
    private String cardNumber;
    
    @NotBlank(message = "Hashed PIN is mandatory")
    private String hashedPin;
    
    @NotNull(message = "Amount is mandatory")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private Double amount;
    
    @NotBlank(message = "Type is mandatory")
    @Pattern(regexp = "withdraw|topup", message = "Type must be 'withdraw' or 'topup'")
    private String type;
}

