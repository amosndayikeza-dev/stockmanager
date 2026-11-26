package com.stockmanager.modules.auth.api;

import java.util.Optional;
import java.util.UUID;

public interface AuthFacade {
    Optional<UserSnapshot> findById(UUID id);
    Optional<UserSnapshot> findByEmail(String email);
}
