package com.banking.util;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

public class PinHashUtil {
    
    /**
     * Hash PIN using SHA-256 with card number as salt
     * @param pin Plaintext PIN
     * @param cardNumber Card number used as salt
     * @return SHA-256 hash of (pin + cardNumber)
     */
    public static String hashPin(String pin, String cardNumber) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            String input = pin + cardNumber; // PIN + card number as salt
            byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            
            // Convert byte array to hexadecimal string
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 algorithm not available", e);
        }
    }
    
    /**
     * Verify PIN by comparing hashed PIN with stored hash
     * @param pin Plaintext PIN
     * @param cardNumber Card number
     * @param storedHash Stored hash from database
     * @return true if PIN matches
     */
    public static boolean verifyPin(String pin, String cardNumber, String storedHash) {
        String computedHash = hashPin(pin, cardNumber);
        return computedHash.equals(storedHash);
    }
}

