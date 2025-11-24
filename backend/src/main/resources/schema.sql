-- User table for authentication
CREATE TABLE IF NOT EXISTS USERS (
    username VARCHAR(50) PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL
);

-- Card table
CREATE TABLE IF NOT EXISTS CARD (
    card_number VARCHAR(16) PRIMARY KEY,
    pin_hash VARCHAR(255) NOT NULL,
    balance DECIMAL(19, 2) NOT NULL DEFAULT 0.00,
    customer_id VARCHAR(50) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES USERS(username)
);

-- Transaction log table
CREATE TABLE IF NOT EXISTS TRANSACTION_LOG (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    card_number VARCHAR(16) NOT NULL,
    type VARCHAR(20) NOT NULL,
    amount DECIMAL(19, 2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    response_message VARCHAR(500),
    FOREIGN KEY (card_number) REFERENCES CARD(card_number)
);

