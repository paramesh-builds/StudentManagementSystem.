package com.studentmanagement.backend.Service;

import com.studentmanagement.backend.Components.MyUserPrinciple;
import com.studentmanagement.backend.DTO.LoginRequest;
import com.studentmanagement.backend.DTO.RegisterRequest;
import com.studentmanagement.backend.Exception.UsernameAlreadyExistsException;
import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Service
public class UserSerivce {
    private final UserRepository userRepo ;

    private final AuthenticationManager authenticationManager;

    private final JwtSerivce jwtSerivce;

    @Autowired
    private BCryptPasswordEncoder encoder;

    public UserSerivce(UserRepository userRepo
            ,AuthenticationManager authenticationManager,
                       JwtSerivce jwtSerivce) {
        this.userRepo = userRepo;
        this.authenticationManager = authenticationManager;
        this.jwtSerivce = jwtSerivce;
    }

    //bcptr libaray
    //convert the password into hashcode before storing into db
    public Users register(RegisterRequest request) {

        if(userRepo.existsByUsername(request.getUsername())){
            throw new UsernameAlreadyExistsException("Username is already Exist");
        }
        Users user = new Users();

        user.setRole("USER");
        user.setProvider("LOCAL");
        user.setUsername(request.getUsername());
        user.setPassword(encoder.encode(request.getPassword()));
        return userRepo.save(user);
    }

    public String verify(LoginRequest request) throws BadCredentialsException {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getUsername(),
                                request.getPassword()
                        )
                );

        MyUserPrinciple principle =
                (MyUserPrinciple) authentication.getPrincipal();

        return jwtSerivce.genrateToken(
                principle.getUsername(),
                principle.getUser().getRole(),
                principle.getUser().getTokenVersion()
        );

    }

    public Users processGoogleUser(OAuth2User oAuth2User){
        String providerId = oAuth2User.getAttribute("sub");
        String email = oAuth2User.getAttribute("email");

        Users  user = userRepo.findByProviderAndProviderId(
                "GOOGLE",providerId
        );

        // Case 1: This exact Google account already exists
        if (user != null) {
            return user;
        }

       // Case 2: No Google account exists, but this email belongs to a LOCAL account
        if (userRepo.existsByUsername(email)) {
            throw new UsernameAlreadyExistsException(
                    "An account with this email already exists"
            );
        }

        user = new Users();

        user.setUsername(email);
        user.setProvider("GOOGLE");
        user.setProviderId(providerId);
        user.setRole("USER");

        user = userRepo.save(user);
        return user;
    }

    public void invalidateTokens(String username){
        Users user =  userRepo.findByUsername(username);

        if (user == null) {
            throw new UsernameNotFoundException("User not found");
        }

        user.setTokenVersion(user.getTokenVersion() + 1);

        userRepo.save(user);
    }

}
