package com.ministerio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.UUID;

public class UsuarioDtos {

    public record UsuarioRequest(
            @NotBlank(message = "Nome é obrigatório") String nome,
            @NotBlank(message = "Email é obrigatório") @Email(message = "Email inválido") String email,
            String senha,
            String role
    ) {}

    public record UsuarioResponse(UUID id, String nome, String email, String role, Boolean ativo) {}
}
