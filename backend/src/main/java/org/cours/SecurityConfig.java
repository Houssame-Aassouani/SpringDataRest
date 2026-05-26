package org.cours;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

/**
 * Configuration de Spring Security.
 * 
 * Pour le développement, on désactive CSRF et on autorise toutes les requêtes
 * afin de faciliter les tests avec le frontend React.
 * 
 * En production, il faudrait :
 * - Activer CSRF
 * - Configurer l'authentification Basic Auth avec des utilisateurs en base
 * - Restreindre les endpoints sensibles
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        // Désactive CSRF pour permettre les requêtes POST/PUT/DELETE depuis React
        http.csrf().disable()
            // Autorise toutes les requêtes sans authentification (mode développement)
            .authorizeRequests()
            .anyRequest().permitAll()
            .and()
            // Active les requêtes CORS
            .cors();

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
