package com.stockmanager.modules.auth.infrastructure;

import com.stockmanager.modules.auth.domain.User;
import com.stockmanager.modules.auth.domain.UserRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
interface UserJpaRepository extends JpaRepository<User, UUID>, UserRepository {
}
