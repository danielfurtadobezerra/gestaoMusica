package com.ministerio.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public class EscalaDtos {

    public record EscalaRequest(@NotNull(message = "Servo é obrigatório") UUID servoId) {}

    public record EscalaResponse(
            UUID id,
            ServoDtos.ServoResponse servo,
            String adicionadoPorNome
    ) {}
}
