package com.ministerio.service;

import com.ministerio.dto.AuthDtos.LoginResponse;
import com.ministerio.dto.AuthDtos.RefreshResponse;
import com.ministerio.dto.AuthDtos.UsuarioResponse;
import com.ministerio.entity.Usuario;
import com.ministerio.exception.UnauthorizedException;
import com.ministerio.repository.UsuarioRepository;
import com.ministerio.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final JwtUtil jwtUtil;

    public record LoginResult(String accessToken, String refreshToken, LoginResponse response) {}

    public LoginResult login(String email, String senha) {
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, senha));
        } catch (BadCredentialsException ex) {
            throw new UnauthorizedException("Credenciais inválidas");
        }

        Usuario usuario = usuarioRepository.findByEmailAndAtivoTrue(email)
                .orElseThrow(() -> new UnauthorizedException("Credenciais inválidas"));

        String accessToken = jwtUtil.generateAccessToken(usuario.getId(), usuario.getEmail(), usuario.getRole());
        String refreshToken = jwtUtil.generateRefreshToken(usuario.getId());

        LoginResponse response = new LoginResponse(
                accessToken,
                new UsuarioResponse(usuario.getId(), usuario.getNome(), usuario.getEmail(), usuario.getRole())
        );

        return new LoginResult(accessToken, refreshToken, response);
    }

    public RefreshResponse refresh(String refreshToken) {
        if (refreshToken == null || !jwtUtil.isValid(refreshToken) || !"refresh".equals(jwtUtil.extractType(refreshToken))) {
            throw new UnauthorizedException("Sessão expirada. Faça login novamente.");
        }

        var userId = jwtUtil.extractUserId(refreshToken);
        Usuario usuario = usuarioRepository.findById(userId)
                .filter(Usuario::getAtivo)
                .orElseThrow(() -> new UnauthorizedException("Sessão expirada. Faça login novamente."));

        String accessToken = jwtUtil.generateAccessToken(usuario.getId(), usuario.getEmail(), usuario.getRole());
        return new RefreshResponse(accessToken);
    }
}
