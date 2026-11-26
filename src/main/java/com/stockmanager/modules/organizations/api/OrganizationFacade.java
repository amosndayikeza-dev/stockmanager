package com.stockmanager.modules.organizations.api;

import java.util.Optional;
import java.util.UUID;

public interface OrganizationFacade {
    OrganizationSnapshot create(String name, String legalIdentifier, String city, String countryCode, String currency);
    Optional<OrganizationSnapshot> findById(UUID id);
}
