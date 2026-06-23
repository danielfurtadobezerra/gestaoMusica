package com.ministerio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;
import java.util.UUID;

public class GrupoFixoDtos {

    public record GrupoFixoRequest(
            @NotBlank(message = "Nome é obrigatório") String nome,
            @NotBlank(message = "Tipo é obrigatório") String tipo,
            @NotBlank(message = "Dia da semana é obrigatório") String diaSemana,
            String horario
    ) {}

    public record GrupoFixoResponse(
            UUID id,
            String nome,
            String tipo,
            String diaSemana,
            String horario,
            List<ServoDtos.ServoResponse> membros
    ) {}

    public record MembroRequest(@NotNull(message = "Servo é obrigatório") UUID servoId) {}
}
