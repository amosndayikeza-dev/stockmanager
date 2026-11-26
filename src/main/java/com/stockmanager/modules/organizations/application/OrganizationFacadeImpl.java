package com.stockmanager.modules.organizations.application;

import com.stockmanager.modules.organizations.api.OrganizationFacade;
import com.stockmanager.modules.organizations.api.OrganizationSnapshot;
import com.stockmanager.modules.organizations.domain.Organization;
import com.stockmanager.modules.organizations.domain.OrganizationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
class OrganizationFacadeImpl implements OrganizationFacade {

    private final OrganizationRepository repository;

    OrganizationFacadeImpl(OrganizationRepository repository) {
        this.repository = repository;
    }

    @Override
    public OrganizationSnapshot create(String name, String legalIdentifier, String city, String countryCode, String currency) {
        var org = new Organization(name, legalIdentifier, city, countryCode, currency);
        var saved = repository.save(org);
        return toSnapshot(saved);
    }

    @Override
    public Optional<OrganizationSnapshot> findById(UUID id) {
        return repository.findById(id).map(this::toSnapshot);
    }

    private OrganizationSnapshot toSnapshot(Organization org) {
        return new OrganizationSnapshot(org.getId(), org.getName(), org.getCurrency());
    }
}
