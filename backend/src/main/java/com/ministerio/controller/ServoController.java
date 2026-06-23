package com.ministerio.controller;

import com.ministerio.dto.ServoDtos.HistoricoItem;
import com.ministerio.dto.ServoDtos.ServoRequest;
import com.ministerio.dto.ServoDtos.ServoResponse;
import com.ministerio.service.ServoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/servos")
@RequiredArgsConstructor
public class ServoController {

    private final ServoService servoService;

    @GetMapping
    public List<ServoResponse> listar() {
        return servoService.listarAtivos();
    }

    @GetMapping("/{id}")
    public ServoResponse buscar(@PathVariable UUID id) {
        return servoService.buscarPorId(id);
    }

    @GetMapping("/{id}/historico")
    public List<HistoricoItem> historico(@PathVariable UUID id) {
        return servoService.historico(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ServoResponse> criar(@Valid @RequestBody ServoRequest request) {
        return ResponseEntity.ok(servoService.criar(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ServoResponse editar(@PathVariable UUID id, @Valid @RequestBody ServoRequest request) {
        return servoService.editar(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> desativar(@PathVariable UUID id) {
        servoService.desativar(id);
        return ResponseEntity.noContent().build();
    }
}
