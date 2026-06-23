package com.ministerio.controller;

import com.ministerio.dto.EscalaDtos.EscalaRequest;
import com.ministerio.dto.EscalaDtos.EscalaResponse;
import com.ministerio.dto.ServoDtos.ServoResponse;
import com.ministerio.security.AuthenticatedUser;
import com.ministerio.service.EscalaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/eventos/{eventoId}/escalas")
@RequiredArgsConstructor
public class EscalaController {

    private final EscalaService escalaService;

    @GetMapping
    public List<EscalaResponse> listar(@PathVariable UUID eventoId) {
        return escalaService.listar(eventoId);
    }

    @GetMapping("/disponiveis")
    public List<ServoResponse> disponiveis(@PathVariable UUID eventoId) {
        return escalaService.disponiveisParaEvento(eventoId);
    }

    @PostMapping
    public ResponseEntity<EscalaResponse> adicionar(
            @PathVariable UUID eventoId,
            @Valid @RequestBody EscalaRequest request,
            @AuthenticationPrincipal AuthenticatedUser usuario
    ) {
        UUID usuarioId = usuario != null ? usuario.id() : null;
        return ResponseEntity.ok(escalaService.adicionar(eventoId, request.servoId(), usuarioId));
    }

    @DeleteMapping("/{servoId}")
    public ResponseEntity<Void> remover(@PathVariable UUID eventoId, @PathVariable UUID servoId) {
        escalaService.remover(eventoId, servoId);
        return ResponseEntity.noContent().build();
    }
}
