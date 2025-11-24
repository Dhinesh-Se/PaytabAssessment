# Banking System POC

A comprehensive Banking System Proof of Concept built with Spring Boot backend and Angular frontend, featuring role-based access control, secure PIN hashing, and transaction processing.

## Architecture Overview

```
Angular UI (Super Admin & Customer)
            |
            v
    Spring Boot Backend
    -------------------------
    |     System 1          |
    | Routing + Validation  |
    -------------------------
            |
            v
    -------------------------
    |     System 2          |
    | Card/Pin/Balance     |
    | Validation + Core   |
    | Banking Logic       |
    -------------------------
            |
    In-Memory H2 Database
```

## Technology Stack

### Backend
- Spring Boot 3.2.0
- Spring Security with JWT Authentication
- Spring Data JPA
- H2 In-Memory Database
- Lombok
- JWT (jjwt 0.12.3)

### Frontend
- Angular 17+
- Angular Material (optional)
- JWT Authentication
- RxJS

## Features

### Core Features
- ✅ Transaction processing (Withdraw & Top-up)
- ✅ Card validation & routing (cards starting with '4')
- ✅ PIN hashing using SHA-256 (PIN + Card Number as salt)
- ✅ Secure PIN handling (never stored/logged in plaintext)
- ✅ Role-based UI (Super Admin & Customer)
- ✅ In-memory H2 database
- ✅ Transaction logging & monitoring

### System 1 - Transaction Routing Service
- Validates transaction requests
- Enforces routing rule: card must start with '4'
- Forwards valid requests to System 2
- Returns unified response

### System 2 - Core Banking Service
- Validates card existence
- Validates PIN using SHA-256 hashed comparison
- Performs withdraw/top-up operations
- Checks balance for withdrawals
- Updates balance and logs transactions

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- Angular CLI 17+

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup (Angular)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

The Angular frontend will start on `http://localhost:4100`

### Frontend Setup (React)

1. Navigate to the frontend2 directory:
```bash
cd frontend2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The React frontend will start on `http://localhost:3000`

## Default Credentials

### Super Admin
- Username: `admin`
- Password: `password123`

### Customer
- Username: `customer1`
- Password: `password123`

## Sample Card Data

- Card Number: `4123456789123456`
- PIN: `1234`
- Initial Balance: `$1000.00`

- Card Number: `4123456789123457`
- PIN: `1234`
- Initial Balance: `$500.00`

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Login and get JWT token

### System 1 - Transaction Routing
- `POST /api/v1/transaction` - Process transaction (withdraw/topup)

### System 2 - Core Banking
- `POST /api/v1/system2/process` - Internal endpoint for transaction processing

### Customer Endpoints
- `GET /api/v1/customer/balance` - Get customer balance
- `GET /api/v1/customer/transactions` - Get customer transaction history
- `GET /api/v1/customer/cards` - Get customer cards

### Admin Endpoints
- `GET /api/v1/admin/transactions` - Get all transactions (with filters)
  - Query parameters: `cardNumber`, `type`, `startDate`, `endDate`

## API Request/Response Examples

### Login Request
```json
POST /api/v1/auth/login
{
  "username": "customer1",
  "password": "password123"
}
```

### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "customer1",
  "role": "CUSTOMER"
}
```

### Transaction Request (System 1)
```json
POST /api/v1/transaction
{
  "cardNumber": "4123456789123456",
  "pin": "1234",
  "amount": 200,
  "type": "withdraw"
}
```

### Transaction Response
```json
{
  "success": true,
  "message": "WITHDRAW successful. New balance: 800.00",
  "balance": 800.00,
  "cardNumber": "4123456789123456",
  "type": "withdraw",
  "amount": 200
}
```

## Security Features

1. **PIN Hashing**: PINs are hashed using SHA-256 with card number as salt
   - Formula: `SHA-256(PIN + CardNumber)`
   - Never stored or logged in plaintext

2. **JWT Authentication**: All API endpoints (except login) require JWT token
   - Token includes username and role
   - Token expiration: 24 hours

3. **Role-Based Access Control**:
   - Super Admin: Can view all transactions
   - Customer: Can only view own transactions

4. **CORS Configuration**: Configured for Angular frontend (port 4100) and React frontend (port 3000)

## Database Schema

### USER Table
- `username` (VARCHAR, PK)
- `password` (VARCHAR) - BCrypt hashed
- `role` (VARCHAR) - 'SUPER_ADMIN' or 'CUSTOMER'

### CARD Table
- `card_number` (VARCHAR(16), PK)
- `pin_hash` (VARCHAR(255)) - SHA-256 hash
- `balance` (DECIMAL(19,2))
- `customer_id` (VARCHAR) - FK to USER

### TRANSACTION_LOG Table
- `id` (BIGINT, PK, AUTO_INCREMENT)
- `card_number` (VARCHAR(16))
- `type` (VARCHAR(20)) - 'withdraw' or 'topup'
- `amount` (DECIMAL(19,2))
- `status` (VARCHAR(20)) - 'SUCCESS' or 'FAILED'
- `timestamp` (TIMESTAMP)
- `response_message` (VARCHAR(500))

## Testing

### Test Cases Covered

1. ✅ Valid top-up transaction
2. ✅ Valid withdrawal transaction
3. ✅ Invalid PIN validation
4. ✅ Invalid card validation
5. ✅ Insufficient balance check
6. ✅ Card range not supported (non-'4' cards)
7. ✅ Super Admin sees all transaction logs
8. ✅ Customer sees only own transaction logs

### Manual Testing

1. **Login as Customer**:
   - Login with `customer1` / `password123`
   - View dashboard with balance
   - Perform top-up transaction
   - View transaction history

2. **Login as Super Admin**:
   - Login with `admin` / `password123`
   - View all transactions
   - Filter by card number, type, date range

3. **Test Transaction Scenarios**:
   - Valid top-up: Card `4123456789123456`, PIN `1234`, Amount `100`
   - Valid withdrawal: Card `4123456789123456`, PIN `1234`, Amount `50`
   - Invalid PIN: Card `4123456789123456`, PIN `9999`
   - Invalid card: Card `5123456789123456` (doesn't start with '4')
   - Insufficient balance: Withdraw more than available balance

## H2 Console

Access H2 console at: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:bankingdb`
- Username: `sa`
- Password: (empty)

## Project Structure

```
banking-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/banking/
│   │   │   │   ├── config/          # Configuration classes
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   ├── entity/          # JPA entities
│   │   │   │   ├── repository/      # JPA repositories
│   │   │   │   ├── security/         # Security configuration
│   │   │   │   ├── service/         # Business logic
│   │   │   │   └── util/            # Utility classes
│   │   │   └── resources/
│   │   │       ├── application.yml  # Application configuration
│   │   │       └── schema.sql       # Database schema
│   │   └── test/                    # Test files
│   └── pom.xml                      # Maven dependencies
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── admin/               # Admin components
    │   │   ├── auth/                # Authentication components
    │   │   ├── customer/            # Customer components
    │   │   └── core/                # Core services, guards, interceptors
    │   ├── index.html
    │   └── styles.css
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

## Troubleshooting

### Backend Issues
- Ensure Java 17+ is installed: `java -version`
- Check if port 8080 is available
- Verify Maven dependencies: `mvn dependency:resolve`

### Frontend Issues
- Ensure Node.js 18+ is installed: `node -v`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Angular CLI version: `ng version`

### Database Issues
- H2 database is in-memory, data resets on application restart
- Check H2 console for database state
- Verify schema.sql and DataInitializer.java are working

## Future Enhancements

- [ ] Add unit tests and integration tests
- [ ] Implement withdraw functionality in UI
- [ ] Add transaction export functionality
- [ ] Implement real-time balance updates
- [ ] Add transaction notifications
- [ ] Implement card management features
- [ ] Add audit logging
- [ ] Implement rate limiting
- [ ] Add API documentation with Swagger

## License

This is a proof of concept project for assessment purposes.

## Contact

For questions or issues, please refer to the technical design document.

