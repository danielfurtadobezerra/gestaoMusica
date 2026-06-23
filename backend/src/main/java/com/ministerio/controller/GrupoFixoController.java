package com.ministerio.controller;

import com.ministerio.dto.GrupoFixoDtos.GrupoFixoRequest;
import com.ministerio.dto.GrupoFixoDtos.GrupoFixoResponse;
import com.ministerio.dto.GrupoFixoDtos.MembroRequest;
import com.ministerio.service.GrupoFixoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/grupos-fixos")
@RequiredArgsConstructor
public class GrupoFixoController {

    private final GrupoFixoService grupoFixoService;

    @GetMapping
    public List<GrupoFixoResponse> listar(@RequestParam String tipo) {
        return grupoFixoService.listarPorTipo(tipo);
    }

    @GetMapping("/{id}")
    public GrupoFixoResponse buscar(@PathVariable UUID id) {
        return grupoFixoService.buscarPorId(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<GrupoFixoResponse> criar(@Valid @RequestBody GrupoFixoRequest request) {
        return ResponseEntity.ok(grupoFixoService.criar(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public GrupoFixoResponse editar(@PathVariable UUID id, @Valid @RequestBody GrupoFixoRequest request) {
        return grupoFixoService.editar(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> remover(@PathVariable UUID id) {
        grupoFixoService.remover(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/membros")
    public GrupoFixoResponse adicionarMembro(@PathVariable UUID id, @Valid @RequestBody MembroRequest request) {
        return grupoFixoService.adicionarMembro(id, request.servoId());
    }

    @DeleteMapping("/{id}/membros/{servoId}")
    public GrupoFixoResponse removerMembro(@PathVariable UUID id, @PathVariable UUID servoId) {
        return grupoFixoService.removerMembro(id, servoId);
    }
}
