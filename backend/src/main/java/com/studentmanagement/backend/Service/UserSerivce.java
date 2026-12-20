package com.studentmanagement.backend.Service;

import com.studentmanagement.backend.Components.MyUserPrinciple;
import com.studentmanagement.backend.Exception.UsernameAlreadyExistsException;
import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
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

    public Users register(Users user) {

        if(userRepo.existsByUsername(user.getUsername())){
            throw new UsernameAlreadyExistsException("Username is already Exist");
        }
        user.setRole("USER");
        user.setPassword(encoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

    public String verify(Users user) throws BadCredentialsException {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getUsername() , user.getPassword())
        );

        if(authentication.isAuthenticated()) {
            MyUserPrinciple principle = (MyUserPrinciple) authentication.getPrincipal();
            return jwtSerivce.genrateToken(principle.getUsername() , principle.getUser().getRole());
        }else {
            return "login failed";
        }
    }
}
