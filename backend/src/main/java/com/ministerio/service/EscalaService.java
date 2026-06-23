package com.ministerio.service;

import com.ministerio.dto.EscalaDtos.EscalaResponse;
import com.ministerio.dto.ServoDtos.ServoResponse;
import com.ministerio.entity.Escala;
import com.ministerio.entity.Evento;
import com.ministerio.entity.Servo;
import com.ministerio.entity.Usuario;
import com.ministerio.exception.ConflictException;
import com.ministerio.exception.NotFoundException;
import com.ministerio.repository.EscalaRepository;
import com.ministerio.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EscalaService {

    private final EscalaRepository escalaRepository;
    private final EventoService eventoService;
    private final ServoService servoService;
    private final UsuarioRepository usuarioRepository;

    @Transactional(readOnly = true)
    public List<EscalaResponse> listar(UUID eventoId) {
        eventoService.buscarEntidade(eventoId);
        return escalaRepository.findByEvento_Id(eventoId).stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<ServoResponse> disponiveisParaEvento(UUID eventoId) {
        eventoService.buscarEntidade(eventoId);
        List<UUID> jaEscalados = escalaRepository.findByEvento_Id(eventoId).stream()
                .map(e -> e.getServo().getId())
                .toList();

        return servoService.listarAtivos().stream()
                .filter(s -> !jaEscalados.contains(s.id()))
                .toList();
    }

    @Transactional
    public EscalaResponse adicionar(UUID eventoId, UUID servoId, UUID usuarioId) {
        Evento evento = eventoService.buscarEntidade(eventoId);
        Servo servo = servoService.buscarEntidade(servoId);

        if (escalaRepository.existsByEvento_IdAndServo_Id(eventoId, servoId)) {
            throw new ConflictException("Este servo já está escalado para este evento");
        }

        Usuario usuario = usuarioId != null ? usuarioRepository.findById(usuarioId).orElse(null) : null;

        Escala escala = Escala.builder()
                .evento(evento)
                .servo(servo)
                .adicionadoPor(usuario)
                .build();

        return toResponse(escalaRepository.save(escala));
    }

    @Transactional
    public void remover(UUID eventoId, UUID servoId) {
        eventoService.buscarEntidade(eventoId);
        Escala escala = escalaRepository.findByEvento_IdAndServo_Id(eventoId, servoId)
                .orElseThrow(() -> new NotFoundException("Escala não encontrada"));
        escalaRepository.delete(escala);
    }

    private EscalaResponse toResponse(Escala escala) {
        return new EscalaResponse(
                escala.getId(),
                servoService.toResponse(escala.getServo()),
                escala.getAdicionadoPor() != null ? escala.getAdicionadoPor().getNome() : null
        );
    }
}
