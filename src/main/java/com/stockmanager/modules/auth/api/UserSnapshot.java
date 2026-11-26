package com.stockmanager.modules.auth.api;

import java.util.UUID;

public record UserSnapshot(
    UUID id,
    UUID organizationId,
    String email,
    String firstName,
    String lastName,
    String role
) {}
