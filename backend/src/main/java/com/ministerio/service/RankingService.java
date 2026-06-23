package com.ministerio.service;

import com.ministerio.dto.RankingDtos.RankingItem;
import com.ministerio.entity.Escala;
import com.ministerio.entity.Servo;
import com.ministerio.repository.EscalaRepository;
import com.ministerio.repository.ServoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RankingService {

    private final ServoRepository servoRepository;
    private final EscalaRepository escalaRepository;

    @Transactional(readOnly = true)
    public List<RankingItem> ranking(String periodo) {
        LocalDate hoje = LocalDate.now();
        LocalDate from = inicioPeriodo(periodo, hoje);
        LocalDate to = fimPeriodo(periodo, hoje);

        List<Servo> servos = servoRepository.findByAtivoTrueOrderByNomeAsc();

        return servos.stream()
                .map(servo -> {
                    List<Escala> escalasServo = escalaRepository.findByServo_Id(servo.getId()).stream()
                            .filter(e -> !e.getEvento().getData().isBefore(from) && !e.getEvento().getData().isAfter(to))
                            .toList();

                    long total = escalasServo.size();

                    LocalDate ultimo = escalasServo.stream()
                            .map(e -> e.getEvento().getData())
                            .filter(d -> !d.isAfter(hoje))
                            .max(Comparator.naturalOrder())
                            .orElse(null);

                    LocalDate proximo = escalasServo.stream()
                            .map(e -> e.getEvento().getData())
                            .filter(d -> d.isAfter(hoje))
                            .min(Comparator.naturalOrder())
                            .orElse(null);

                    return new RankingItem(servo.getId(), servo.getNome(), servo.getRoles(), servo.getCor(), total, ultimo, proximo);
                })
                .sorted(Comparator.comparingLong(RankingItem::totalServicos).reversed())
                .toList();
    }

    private LocalDate inicioPeriodo(String periodo, LocalDate hoje) {
        return switch (periodo == null ? "TUDO" : periodo) {
            case "MES_ATUAL" -> hoje.with(TemporalAdjusters.firstDayOfMonth());
            case "TRIMESTRE" -> hoje;
            case "SEMESTRE" -> hoje;
            default -> LocalDate.of(2000, 1, 1);
        };
    }

    private LocalDate fimPeriodo(String periodo, LocalDate hoje) {
        return switch (periodo == null ? "TUDO" : periodo) {
            case "MES_ATUAL" -> hoje.with(TemporalAdjusters.lastDayOfMonth());
            case "TRIMESTRE" -> hoje.plusMonths(3);
            case "SEMESTRE" -> hoje.plusMonths(6);
            default -> LocalDate.of(2100, 1, 1);
        };
    }
}
