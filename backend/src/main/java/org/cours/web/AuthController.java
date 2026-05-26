package org.cours.web;

import org.cours.modele.UserAccount;
import org.cours.modele.UserAccountRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserAccountRepo userAccountRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/auth/signup")
    public ResponseEntity<?> signup(@RequestBody AuthRequest request) {
        if (isBlank(request.getName()) || isBlank(request.getEmail()) || isBlank(request.getPassword())) {
            return ResponseEntity.badRequest().body("Name, email and password are required.");
        }

        String email = request.getEmail().trim().toLowerCase();
        if (userAccountRepo.existsByEmail(email)) {
            return ResponseEntity.badRequest().body("Email already exists.");
        }

        UserAccount account = new UserAccount(
                request.getName().trim(),
                email,
                passwordEncoder.encode(request.getPassword())
        );

        return ResponseEntity.ok(toResponse(userAccountRepo.save(account)));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        if (isBlank(request.getEmail()) || isBlank(request.getPassword())) {
            return ResponseEntity.badRequest().body("Email and password are required.");
        }

        return userAccountRepo.findByEmail(request.getEmail().trim().toLowerCase())
                .filter(account -> passwordEncoder.matches(request.getPassword(), account.getPasswordHash()))
                .map(account -> ResponseEntity.ok(toResponse(account)))
                .orElse(ResponseEntity.status(401).body(null));
    }

    private AuthResponse toResponse(UserAccount account) {
        return new AuthResponse(account.getId(), account.getName(), account.getEmail());
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
