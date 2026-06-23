package com.ministerio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.UUID;

public class AuthDtos {

    public record LoginRequest(
            @NotBlank(message = "Email é obrigatório") @Email(message = "Email inválido") String email,
            @NotBlank(message = "Senha é obrigatória") String senha
    ) {}

    public record LoginResponse(String accessToken, UsuarioResponse usuario) {}

    public record RefreshResponse(String accessToken) {}

    public record UsuarioResponse(UUID id, String nome, String email, String role) {}
}
