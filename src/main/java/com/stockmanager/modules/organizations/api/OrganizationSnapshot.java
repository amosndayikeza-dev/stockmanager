package com.stockmanager.modules.organizations.api;

import java.util.UUID;

public record OrganizationSnapshot(
    UUID id,
    String name,
    String currency
) {}
