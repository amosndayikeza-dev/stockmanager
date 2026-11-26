package com.stockmanager.modules.auth.application;

import com.stockmanager.modules.auth.application.dto.AuthResponse;
import com.stockmanager.modules.auth.application.dto.LoginCommand;
import com.stockmanager.modules.auth.application.dto.RegisterCommand;
import com.stockmanager.modules.auth.domain.User;
import com.stockmanager.modules.auth.domain.UserRepository;
import com.stockmanager.modules.auth.domain.UserRole;
import com.stockmanager.modules.auth.infrastructure.JwtTokenProvider;
import com.stockmanager.modules.organizations.api.OrganizationFacade;
import com.stockmanager.shared.domain.DomainException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final OrganizationFacade organizationFacade;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UserRepository userRepository,
                       OrganizationFacade organizationFacade,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.organizationFacade = organizationFacade;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterCommand cmd) {
        if (userRepository.existsByEmail(cmd.email().toLowerCase().trim())) {
            throw new DomainException("Email already in use: " + cmd.email());
        }

        // 1. Créer l'organisation via la facade
        var org = organizationFacade.create(
            cmd.organizationName(), null, null, "FRA", "EUR"
        );

        // 2. Créer l'utilisateur admin lié à cette org
        var user = new User(
            org.id(),
            cmd.email(),
            passwordEncoder.encode(cmd.password()),
            cmd.firstName(),
            cmd.lastName(),
            UserRole.STORE_MANAGER
        );
        var saved = userRepository.save(user);

        return buildAuthResponse(saved);
    }

    @Transactional
    public AuthResponse login(LoginCommand cmd) {
        var user = userRepository.findByEmail(cmd.email().toLowerCase().trim())
            .orElseThrow(() -> new DomainException("Invalid credentials"));

        if (!user.isActive()) {
            throw new DomainException("User account is disabled");
        }

        if (!passwordEncoder.matches(cmd.password(), user.getPasswordHash())) {
            throw new DomainException("Invalid credentials");
        }

        user.recordLogin();
        userRepository.save(user);

        return buildAuthResponse(user);
    }

    private AuthResponse buildAuthResponse(User user) {
        var access = jwtTokenProvider.generateAccessToken(user);
        var refresh = jwtTokenProvider.generateRefreshToken(user);

        return new AuthResponse(
            access,
            refresh,
            new AuthResponse.UserInfo(
                user.getId(),
                user.getOrganizationId(),
                user.getEmail(),
                user.getFirstName(),
                user.getLastName(),
                user.getRole().name()
            )
        );
    }
}
