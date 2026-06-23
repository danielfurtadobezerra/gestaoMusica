package com.ministerio.service;

import com.ministerio.dto.ServoDtos.HistoricoItem;
import com.ministerio.dto.ServoDtos.ServoRequest;
import com.ministerio.dto.ServoDtos.ServoResponse;
import com.ministerio.entity.Escala;
import com.ministerio.entity.Servo;
import com.ministerio.exception.NotFoundException;
import com.ministerio.repository.EscalaRepository;
import com.ministerio.repository.ServoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServoService {

    private final ServoRepository servoRepository;
    private final EscalaRepository escalaRepository;

    @Transactional(readOnly = true)
    public List<ServoResponse> listarAtivos() {
        return servoRepository.findByAtivoTrueOrderByNomeAsc().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ServoResponse buscarPorId(UUID id) {
        return toResponse(buscarEntidade(id));
    }

    public Servo buscarEntidade(UUID id) {
        return servoRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Servo não encontrado"));
    }

    @Transactional
    public ServoResponse criar(ServoRequest request) {
        Servo servo = Servo.builder()
                .nome(request.nome())
                .roles(request.roles())
                .disponibilidade(request.disponibilidade() != null ? request.disponibilidade() : List.of())
                .cor(request.cor() != null ? request.cor() : "#0F6E56")
                .ativo(true)
                .build();
        return toResponse(servoRepository.save(servo));
    }

    @Transactional
    public ServoResponse editar(UUID id, ServoRequest request) {
        Servo servo = buscarEntidade(id);
        servo.setNome(request.nome());
        servo.setRoles(request.roles());
        servo.setDisponibilidade(request.disponibilidade() != null ? request.disponibilidade() : List.of());
        if (request.cor() != null) {
            servo.setCor(request.cor());
        }
        servo.setAtualizadoEm(OffsetDateTime.now());
        return toResponse(servoRepository.save(servo));
    }

    @Transactional
    public void desativar(UUID id) {
        Servo servo = buscarEntidade(id);
        servo.setAtivo(false);
        servo.setAtualizadoEm(OffsetDateTime.now());
        servoRepository.save(servo);
    }

    @Transactional(readOnly = true)
    public List<HistoricoItem> historico(UUID id) {
        buscarEntidade(id);
        return escalaRepository.findByServo_Id(id).stream()
                .map(Escala::getEvento)
                .sorted((a, b) -> b.getData().compareTo(a.getData()))
                .map(evento -> new HistoricoItem(evento.getId(), evento.getNome(), evento.getData(), evento.getTipo()))
                .toList();
    }

    public ServoResponse toResponse(Servo servo) {
        return new ServoResponse(
                servo.getId(),
                servo.getNome(),
                servo.getRoles(),
                servo.getDisponibilidade(),
                servo.getAtivo(),
                servo.getCor()
        );
    }
}
