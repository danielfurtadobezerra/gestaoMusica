package com.ministerio.service;

import com.ministerio.dto.EventoDtos.EventoRequest;
import com.ministerio.dto.EventoDtos.EventoResponse;
import com.ministerio.entity.Escala;
import com.ministerio.entity.Evento;
import com.ministerio.exception.NotFoundException;
import com.ministerio.repository.EscalaRepository;
import com.ministerio.repository.EventoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EventoService {

    private final EventoRepository eventoRepository;
    private final EscalaRepository escalaRepository;
    private final ServoService servoService;

    @Transactional(readOnly = true)
    public List<EventoResponse> listar(LocalDate from, LocalDate to, String tipo) {
        List<Evento> eventos;
        if (from != null && to != null) {
            eventos = eventoRepository.findByDataBetweenOrderByDataAsc(from, to);
        } else if (tipo != null && !tipo.isBlank()) {
            eventos = eventoRepository.findByTipoOrderByDataAsc(tipo);
        } else {
            eventos = eventoRepository.findAllByOrderByDataAsc();
        }
        return eventos.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<EventoResponse> proximos30Dias() {
        LocalDate hoje = LocalDate.now();
        return eventoRepository.findByDataBetweenOrderByDataAsc(hoje, hoje.plusDays(30))
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public EventoResponse buscarPorId(UUID id) {
        return toResponse(buscarEntidade(id));
    }

    public Evento buscarEntidade(UUID id) {
        return eventoRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Evento não encontrado"));
    }

    @Transactional
    public EventoResponse criar(EventoRequest request) {
        Evento evento = Evento.builder()
                .nome(request.nome())
                .data(request.data())
                .tipo(request.tipo())
                .observacoes(request.observacoes())
                .build();
        return toResponse(eventoRepository.save(evento));
    }

    @Transactional
    public EventoResponse editar(UUID id, EventoRequest request) {
        Evento evento = buscarEntidade(id);
        evento.setNome(request.nome());
        evento.setData(request.data());
        evento.setTipo(request.tipo());
        evento.setObservacoes(request.observacoes());
        evento.setAtualizadoEm(OffsetDateTime.now());
        return toResponse(eventoRepository.save(evento));
    }

    @Transactional
    public void remover(UUID id) {
        Evento evento = buscarEntidade(id);
        eventoRepository.delete(evento);
    }

    public EventoResponse toResponse(Evento evento) {
        List<Escala> escalas = escalaRepository.findByEvento_Id(evento.getId());
        var servos = escalas.stream()
                .map(Escala::getServo)
                .map(servoService::toResponse)
                .toList();
        return new EventoResponse(
                evento.getId(),
                evento.getNome(),
                evento.getData(),
                evento.getTipo(),
                evento.getObservacoes(),
                servos
        );
    }
}
