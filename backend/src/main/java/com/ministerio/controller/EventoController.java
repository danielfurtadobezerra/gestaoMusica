package com.ministerio.controller;

import com.ministerio.dto.EventoDtos.EventoRequest;
import com.ministerio.dto.EventoDtos.EventoResponse;
import com.ministerio.service.EventoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/eventos")
@RequiredArgsConstructor
public class EventoController {

    private final EventoService eventoService;

    @GetMapping
    public List<EventoResponse> listar(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) String tipo
    ) {
        return eventoService.listar(from, to, tipo);
    }

    @GetMapping("/proximos")
    public List<EventoResponse> proximos() {
        return eventoService.proximos30Dias();
    }

    @GetMapping("/{id}")
    public EventoResponse buscar(@PathVariable UUID id) {
        return eventoService.buscarPorId(id);
    }

    @PostMapping
    public ResponseEntity<EventoResponse> criar(@Valid @RequestBody EventoRequest request) {
        return ResponseEntity.ok(eventoService.criar(request));
    }

    @PutMapping("/{id}")
    public EventoResponse editar(@PathVariable UUID id, @Valid @RequestBody EventoRequest request) {
        return eventoService.editar(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable UUID id) {
        eventoService.remover(id);
        return ResponseEntity.noContent().build();
    }
}
