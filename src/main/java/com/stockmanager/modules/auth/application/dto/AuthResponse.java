package com.stockmanager.modules.auth.application.dto;

import java.util.UUID;

public record AuthResponse(
    String accessToken,
    String refreshToken,
    UserInfo user
) {
    public record UserInfo(
        UUID id,
        UUID organizationId,
        String email,
        String firstName,
        String lastName,
        String role
    ) {}
}
