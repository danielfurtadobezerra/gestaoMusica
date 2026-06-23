package com.ministerio.dto;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public class RankingDtos {

    public record RankingItem(
            UUID servoId,
            String nome,
            List<String> roles,
            String cor,
            long totalServicos,
            LocalDate ultimoServico,
            LocalDate proximoServico
    ) {}
}
