package com.ministerio.repository;

import com.ministerio.entity.GrupoFixo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface GrupoFixoRepository extends JpaRepository<GrupoFixo, UUID> {
    List<GrupoFixo> findByTipo(String tipo);
}
