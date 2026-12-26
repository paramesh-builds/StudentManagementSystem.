package com.studentmanagement.backend.Repository;

import com.studentmanagement.backend.Model.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<Users, Long> {
    Users findByUsername(String username);

    boolean existsByUsername(String username);

    Users findByProviderAndProviderId(String provider, String providerId);
}
