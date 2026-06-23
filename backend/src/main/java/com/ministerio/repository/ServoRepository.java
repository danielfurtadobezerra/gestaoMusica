package com.ministerio.repository;

import com.ministerio.entity.Servo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ServoRepository extends JpaRepository<Servo, UUID> {
    List<Servo> findByAtivoTrueOrderByNomeAsc();
}
