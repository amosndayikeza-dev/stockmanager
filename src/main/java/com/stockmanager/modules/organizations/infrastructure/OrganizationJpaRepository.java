package com.stockmanager.modules.organizations.infrastructure;

import com.stockmanager.modules.organizations.domain.Organization;
import com.stockmanager.modules.organizations.domain.OrganizationRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
interface OrganizationJpaRepository extends JpaRepository<Organization, UUID>, OrganizationRepository {
}
