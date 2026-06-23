package com.ministerio.repository;

import com.ministerio.entity.Evento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface EventoRepository extends JpaRepository<Evento, UUID> {
    List<Evento> findAllByOrderByDataAsc();
    List<Evento> findByDataBetweenOrderByDataAsc(LocalDate from, LocalDate to);
    List<Evento> findByTipoOrderByDataAsc(String tipo);
    List<Evento> findByDataGreaterThanEqualOrderByDataAsc(LocalDate from);
}
