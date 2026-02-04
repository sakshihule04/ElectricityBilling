package com.example.electricitybilling.service;

import com.example.electricitybilling.model.User;
import com.example.electricitybilling.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo;

    public User register(User user) {
        // Validate and save (hash password in real app)
        return userRepo.save(user);
    }

    public User login(String username, String password) {
        User user = userRepo.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
        // Check password (use BCrypt in production)
        return user;
    }
}
