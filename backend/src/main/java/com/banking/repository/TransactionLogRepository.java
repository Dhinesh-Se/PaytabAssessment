package com.banking.repository;

import com.banking.entity.TransactionLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionLogRepository extends JpaRepository<TransactionLog, Long> {
    List<TransactionLog> findByCardNumber(String cardNumber);
    
    @Query("SELECT t FROM TransactionLog t WHERE " +
           "(:cardNumber IS NULL OR t.cardNumber = :cardNumber) AND " +
           "(:type IS NULL OR t.type = :type) AND " +
           "(:startDate IS NULL OR t.timestamp >= :startDate) AND " +
           "(:endDate IS NULL OR t.timestamp <= :endDate)")
    List<TransactionLog> findWithFilters(
        @Param("cardNumber") String cardNumber,
        @Param("type") String type,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
}

