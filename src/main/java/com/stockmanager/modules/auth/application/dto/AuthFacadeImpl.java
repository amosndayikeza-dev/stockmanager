package com.stockmanager.modules.auth.application;

import com.stockmanager.modules.auth.api.AuthFacade;
import com.stockmanager.modules.auth.api.UserSnapshot;
import com.stockmanager.modules.auth.domain.User;
import com.stockmanager.modules.auth.domain.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
class AuthFacadeImpl implements AuthFacade {

    private final UserRepository userRepository;

    AuthFacadeImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public Optional<UserSnapshot> findById(UUID id) {
        return userRepository.findById(id).map(this::toSnapshot);
    }

    @Override
    public Optional<UserSnapshot> findByEmail(String email) {
        return userRepository.findByEmail(email.toLowerCase().trim()).map(this::toSnapshot);
    }

    private UserSnapshot toSnapshot(User user) {
        return new UserSnapshot(
            user.getId(),
            user.getOrganizationId(),
            user.getEmail(),
            user.getFirstName(),
            user.getLastName(),
            user.getRole().name()
        );
    }
}
