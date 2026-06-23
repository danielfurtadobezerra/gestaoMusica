package com.ministerio.repository;

import com.ministerio.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UsuarioRepository extends JpaRepository<Usuario, UUID> {
    Optional<Usuario> findByEmailAndAtivoTrue(String email);
    boolean existsByEmail(String email);
}
