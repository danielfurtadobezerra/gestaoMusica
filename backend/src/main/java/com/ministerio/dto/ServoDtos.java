package com.ministerio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public class ServoDtos {

    public record ServoRequest(
            @NotBlank(message = "Nome é obrigatório") String nome,
            @NotEmpty(message = "Informe ao menos uma função") List<String> roles,
            List<String> disponibilidade,
            String cor
    ) {}

    public record ServoResponse(
            UUID id,
            String nome,
            List<String> roles,
            List<String> disponibilidade,
            Boolean ativo,
            String cor
    ) {}

    public record HistoricoItem(
            UUID eventoId,
            String eventoNome,
            LocalDate eventoData,
            String eventoTipo
    ) {}
}
