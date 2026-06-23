package com.ministerio.service;

import com.ministerio.dto.GrupoFixoDtos.GrupoFixoRequest;
import com.ministerio.dto.GrupoFixoDtos.GrupoFixoResponse;
import com.ministerio.entity.GrupoFixo;
import com.ministerio.entity.Servo;
import com.ministerio.exception.ConflictException;
import com.ministerio.exception.NotFoundException;
import com.ministerio.repository.GrupoFixoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GrupoFixoService {

    private static final Map<String, Integer> ORDEM_DIAS = Map.of(
            "Segunda", 1, "Terça", 2, "Quarta", 3, "Quinta", 4, "Sexta", 5, "Sábado", 6, "Domingo", 7
    );

    private final GrupoFixoRepository grupoFixoRepository;
    private final ServoService servoService;

    @Transactional(readOnly = true)
    public List<GrupoFixoResponse> listarPorTipo(String tipo) {
        return grupoFixoRepository.findByTipo(tipo).stream()
                .sorted(Comparator
                        .comparing((GrupoFixo g) -> ORDEM_DIAS.getOrDefault(g.getDiaSemana(), 99))
                        .thenComparing(g -> g.getHorario() != null ? g.getHorario() : "")
                        .thenComparing(GrupoFixo::getNome))
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public GrupoFixoResponse buscarPorId(UUID id) {
        return toResponse(buscarEntidade(id));
    }

    public GrupoFixo buscarEntidade(UUID id) {
        return grupoFixoRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Grupo não encontrado"));
    }

    @Transactional
    public GrupoFixoResponse criar(GrupoFixoRequest request) {
        GrupoFixo grupo = GrupoFixo.builder()
                .nome(request.nome())
                .tipo(request.tipo())
                .diaSemana(request.diaSemana())
                .horario(request.horario())
                .build();
        return toResponse(grupoFixoRepository.save(grupo));
    }

    @Transactional
    public GrupoFixoResponse editar(UUID id, GrupoFixoRequest request) {
        GrupoFixo grupo = buscarEntidade(id);
        grupo.setNome(request.nome());
        grupo.setDiaSemana(request.diaSemana());
        grupo.setHorario(request.horario());
        grupo.setAtualizadoEm(OffsetDateTime.now());
        return toResponse(grupoFixoRepository.save(grupo));
    }

    @Transactional
    public void remover(UUID id) {
        GrupoFixo grupo = buscarEntidade(id);
        grupoFixoRepository.delete(grupo);
    }

    @Transactional
    public GrupoFixoResponse adicionarMembro(UUID grupoId, UUID servoId) {
        GrupoFixo grupo = buscarEntidade(grupoId);
        Servo servo = servoService.buscarEntidade(servoId);

        boolean jaMembro = grupo.getMembros().stream().anyMatch(s -> s.getId().equals(servoId));
        if (jaMembro) {
            throw new ConflictException("Este servo já faz parte deste grupo");
        }

        grupo.getMembros().add(servo);
        grupo.setAtualizadoEm(OffsetDateTime.now());
        return toResponse(grupoFixoRepository.save(grupo));
    }

    @Transactional
    public GrupoFixoResponse removerMembro(UUID grupoId, UUID servoId) {
        GrupoFixo grupo = buscarEntidade(grupoId);
        boolean removido = grupo.getMembros().removeIf(s -> s.getId().equals(servoId));
        if (!removido) {
            throw new NotFoundException("Servo não faz parte deste grupo");
        }
        grupo.setAtualizadoEm(OffsetDateTime.now());
        return toResponse(grupoFixoRepository.save(grupo));
    }

    private GrupoFixoResponse toResponse(GrupoFixo grupo) {
        return new GrupoFixoResponse(
                grupo.getId(),
                grupo.getNome(),
                grupo.getTipo(),
                grupo.getDiaSemana(),
                grupo.getHorario(),
                grupo.getMembros().stream().map(servoService::toResponse).toList()
        );
    }
}
