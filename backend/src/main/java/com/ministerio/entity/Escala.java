package com.ministerio.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "escalas", uniqueConstraints = @UniqueConstraint(columnNames = {"evento_id", "servo_id"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Escala {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "evento_id", nullable = false)
    private Evento evento;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "servo_id", nullable = false)
    private Servo servo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "adicionado_por")
    private Usuario adicionadoPor;

    @Column(name = "adicionado_em", insertable = false, updatable = false)
    private OffsetDateTime adicionadoEm;
}
