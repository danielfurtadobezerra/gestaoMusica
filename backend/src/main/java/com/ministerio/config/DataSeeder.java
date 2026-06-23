package com.ministerio.config;

import com.ministerio.entity.Escala;
import com.ministerio.entity.Evento;
import com.ministerio.entity.GrupoFixo;
import com.ministerio.entity.Servo;
import com.ministerio.entity.Usuario;
import com.ministerio.repository.EscalaRepository;
import com.ministerio.repository.EventoRepository;
import com.ministerio.repository.GrupoFixoRepository;
import com.ministerio.repository.ServoRepository;
import com.ministerio.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class DataSeeder implements ApplicationRunner {

    private final UsuarioRepository usuarioRepository;
    private final ServoRepository servoRepository;
    private final EventoRepository eventoRepository;
    private final EscalaRepository escalaRepository;
    private final GrupoFixoRepository grupoFixoRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedUsuarioAdmin();
        Map<String, Servo> servos = seedServos();
        Map<String, Evento> eventos = seedEventos();
        seedEscalas(servos, eventos);
        seedFormacoesMissasDominicais();
    }

    private void seedUsuarioAdmin() {
        if (usuarioRepository.existsByEmail("admin@facedecristo.com")) {
            return;
        }
        Usuario admin = Usuario.builder()
                .nome("Administrador")
                .email("admin@facedecristo.com")
                .senhaHash(passwordEncoder.encode("ministerio2026"))
                .role("ADMIN")
                .ativo(true)
                .build();
        usuarioRepository.save(admin);
    }

    private Map<String, Servo> seedServos() {
        Map<String, Servo> resultado = new HashMap<>();
        if (servoRepository.count() > 0) {
            servoRepository.findAll().forEach(s -> resultado.put(s.getNome(), s));
            return resultado;
        }

        record Seed(String nome, List<String> roles, List<String> disponibilidade) {}

        List<Seed> seeds = List.of(
                new Seed("Daniel", List.of("Violão", "Coordenação"), List.of("Terça", "Quinta", "Domingo")),
                new Seed("Carol", List.of("Voz", "Coordenação"), List.of("Terça", "Domingo")),
                new Seed("Mirtes", List.of("Voz", "Coordenação"), List.of("Quinta", "Domingo")),
                new Seed("Saulo", List.of("Violão", "Voz"), List.of("Domingo")),
                new Seed("Ítalo", List.of("Teclado"), List.of("Terça", "Quinta", "Domingo"))
        );

        for (Seed seed : seeds) {
            Servo servo = Servo.builder()
                    .nome(seed.nome())
                    .roles(seed.roles())
                    .disponibilidade(seed.disponibilidade())
                    .ativo(true)
                    .cor("#0F6E56")
                    .build();
            resultado.put(seed.nome(), servoRepository.save(servo));
        }
        return resultado;
    }

    private Map<String, Evento> seedEventos() {
        Map<String, Evento> resultado = new HashMap<>();
        if (eventoRepository.count() > 0) {
            eventoRepository.findAll().forEach(e -> resultado.put(e.getNome(), e));
            return resultado;
        }

        record Seed(LocalDate data, String nome, String tipo) {}

        List<Seed> seeds = List.of(
                new Seed(LocalDate.of(2026, 6, 27), "São João da Família", "São João"),
                new Seed(LocalDate.of(2026, 7, 4), "Manhã Mariana — julho", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 7, 5), "Missa — relíquias São Carlo Acutis", "Missa"),
                new Seed(LocalDate.of(2026, 7, 9), "Acampamento de Jovens", "Evento Especial"),
                new Seed(LocalDate.of(2026, 7, 16), "Nossa Senhora do Carmo", "Evento Especial"),
                new Seed(LocalDate.of(2026, 7, 19), "Aniversário do Fundador", "Evento Especial"),
                new Seed(LocalDate.of(2026, 7, 31), "Retiro Consagrados Permanentes", "Retiro"),
                new Seed(LocalDate.of(2026, 8, 8), "Manhã Mariana — agosto", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 8, 10), "Semana da Família", "Evento Especial"),
                new Seed(LocalDate.of(2026, 8, 14), "Retiro Consagrados", "Retiro"),
                new Seed(LocalDate.of(2026, 8, 29), "Retiro do Vocacional", "Retiro"),
                new Seed(LocalDate.of(2026, 9, 5), "Manhã Mariana — setembro", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 9, 6), "Bodas dos Fundadores", "Evento Especial"),
                new Seed(LocalDate.of(2026, 9, 11), "SVES Casais", "Retiro"),
                new Seed(LocalDate.of(2026, 9, 25), "SVES Jovens", "Retiro"),
                new Seed(LocalDate.of(2026, 9, 28), "Cerco de Jericó", "Evento Especial"),
                new Seed(LocalDate.of(2026, 10, 1), "Celebração do Baluarte — Santa Teresinha", "Missa"),
                new Seed(LocalDate.of(2026, 10, 3), "Manhã Mariana — outubro", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 10, 4), "Celebração do Baluarte — São Francisco", "Missa"),
                new Seed(LocalDate.of(2026, 10, 5), "Semana da Vida", "Evento Especial"),
                new Seed(LocalDate.of(2026, 10, 10), "Congresso da Família FC", "Congresso"),
                new Seed(LocalDate.of(2026, 10, 17), "Retiro da 1ª Eucaristia", "Retiro"),
                new Seed(LocalDate.of(2026, 10, 19), "Missa do Vocacional", "Missa"),
                new Seed(LocalDate.of(2026, 10, 22), "Celebração do Baluarte — São João Paulo II", "Missa"),
                new Seed(LocalDate.of(2026, 10, 23), "Retiro da Crisma", "Retiro"),
                new Seed(LocalDate.of(2026, 10, 26), "Missa de Renovação da Consagração", "Missa"),
                new Seed(LocalDate.of(2026, 11, 6), "Crisma", "Evento Especial"),
                new Seed(LocalDate.of(2026, 11, 7), "Manhã Mariana — novembro", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 11, 7), "1ª Eucaristia", "Evento Especial"),
                new Seed(LocalDate.of(2026, 11, 8), "Despertar Vocacional", "Evento Especial"),
                new Seed(LocalDate.of(2026, 11, 27), "Retiro Geral — Casais", "Retiro"),
                new Seed(LocalDate.of(2026, 11, 27), "Retiro Geral — Jovens (Externo)", "Retiro"),
                new Seed(LocalDate.of(2026, 12, 5), "Manhã Mariana — dezembro", "Manhã Mariana"),
                new Seed(LocalDate.of(2026, 12, 9), "Natal Face de Cristo", "Natal"),
                new Seed(LocalDate.of(2026, 12, 12), "Natal de Amor da Oficina do Senhor", "Natal")
        );

        for (Seed seed : seeds) {
            Evento evento = Evento.builder()
                    .nome(seed.nome())
                    .data(seed.data())
                    .tipo(seed.tipo())
                    .build();
            resultado.put(seed.nome(), eventoRepository.save(evento));
        }
        return resultado;
    }

    private void seedEscalas(Map<String, Servo> servos, Map<String, Evento> eventos) {
        if (escalaRepository.count() > 0) {
            return;
        }

        Servo daniel = servos.get("Daniel");
        if (daniel == null) {
            return;
        }

        List<String> eventosComDaniel = List.of(
                "São João da Família",
                "Congresso da Família FC",
                "Natal Face de Cristo"
        );

        for (String nomeEvento : eventosComDaniel) {
            Evento evento = eventos.get(nomeEvento);
            if (evento == null) {
                continue;
            }
            Escala escala = Escala.builder()
                    .evento(evento)
                    .servo(daniel)
                    .build();
            escalaRepository.save(escala);
        }
    }

    private void seedFormacoesMissasDominicais() {
        if (!grupoFixoRepository.findByTipo("MISSA").isEmpty()) {
            return;
        }

        List<String> horarios = List.of("08:00", "11:00", "18:30");

        for (String horario : horarios) {
            for (int formacao = 1; formacao <= 2; formacao++) {
                GrupoFixo grupo = GrupoFixo.builder()
                        .nome("Formação " + formacao)
                        .tipo("MISSA")
                        .diaSemana("Domingo")
                        .horario(horario)
                        .build();
                grupoFixoRepository.save(grupo);
            }
        }
    }
}
