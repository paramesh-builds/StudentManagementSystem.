package com.studentmanagement.backend.Service;

import com.studentmanagement.backend.Components.MyUserPrinciple;
import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class MyUserDetailsSerivce implements UserDetailsService {

    private final UserRepository userRepo ;

    MyUserDetailsSerivce(UserRepository userRepository){
        this.userRepo = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        System.out.println("MyUserDetailsService called!");


        Users user =  userRepo.findByUsername(username);


        if(user == null){
            throw new UsernameNotFoundException("Username is not Found with "+username);
        }
        return new MyUserPrinciple(user);
    }
}
