package com.studentmanagement.backend.Service;

import com.studentmanagement.backend.DTO.RegisterRequest;
import com.studentmanagement.backend.Exception.UsernameAlreadyExistsException;
import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserSerivceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtSerivce jwtSerivce;

    private UserSerivce userSerivce;

    @BeforeEach
    void setUp() {
        userSerivce = new UserSerivce(
                userRepository,
                authenticationManager,
                jwtSerivce
        );
        ReflectionTestUtils.setField(
                userSerivce,
                "encoder",
                new BCryptPasswordEncoder(10)
        );
    }

    @Test
    void registerMapsRequestAndForcesLocalUserRole() {
        RegisterRequest request = new RegisterRequest();
        request.setUsername("qa-user");
        request.setPassword("QA_Local_Only_123!");

        when(userRepository.existsByUsername("qa-user")).thenReturn(false);
        when(userRepository.save(any(Users.class))).thenAnswer(invocation ->
                invocation.getArgument(0)
        );

        Users registered = userSerivce.register(request);

        assertEquals("qa-user", registered.getUsername());
        assertEquals("USER", registered.getRole());
        assertEquals("LOCAL", registered.getProvider());
        org.junit.jupiter.api.Assertions.assertTrue(
                registered.getPassword().startsWith("$2")
        );
    }

    @Test
    void googleLoginDoesNotLinkOrOverwriteExistingLocalAccount() {
        OAuth2User googleUser = org.mockito.Mockito.mock(OAuth2User.class);
        when(googleUser.getAttribute("sub")).thenReturn("google-subject");
        when(googleUser.getAttribute("email")).thenReturn("local@example.com");
        when(userRepository.findByProviderAndProviderId("GOOGLE", "google-subject"))
                .thenReturn(null);
        when(userRepository.existsByUsername("local@example.com"))
                .thenReturn(true);

        assertThrows(
                UsernameAlreadyExistsException.class,
                () -> userSerivce.processGoogleUser(googleUser)
        );
    }
}
