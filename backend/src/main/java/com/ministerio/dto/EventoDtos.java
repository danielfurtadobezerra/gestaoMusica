package com.ministerio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public class EventoDtos {

    public record EventoRequest(
            @NotBlank(message = "Nome é obrigatório") String nome,
            @NotNull(message = "Data é obrigatória") LocalDate data,
            @NotBlank(message = "Tipo é obrigatório") String tipo,
            String observacoes
    ) {}

    public record EventoResponse(
            UUID id,
            String nome,
            LocalDate data,
            String tipo,
            String observacoes,
            List<ServoDtos.ServoResponse> servosEscalados
    ) {}

    public record EventoListItem(
            UUID id,
            String nome,
            LocalDate data,
            String tipo,
            List<ServoDtos.ServoResponse> servosEscalados
    ) {}
}
