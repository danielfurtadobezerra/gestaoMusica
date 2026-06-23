package com.ministerio.repository;

import com.ministerio.entity.Escala;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface EscalaRepository extends JpaRepository<Escala, UUID> {

    List<Escala> findByEvento_Id(UUID eventoId);

    List<Escala> findByServo_Id(UUID servoId);

    Optional<Escala> findByEvento_IdAndServo_Id(UUID eventoId, UUID servoId);

    boolean existsByEvento_IdAndServo_Id(UUID eventoId, UUID servoId);

    List<Escala> findByServo_IdAndEvento_DataGreaterThanEqual(UUID servoId, LocalDate data);

    List<Escala> findByEvento_DataGreaterThanEqual(LocalDate data);

    long countByServo_IdAndEvento_DataGreaterThanEqual(UUID servoId, LocalDate data);
}
