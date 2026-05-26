package org.cours;

import static org.assertj.core.api.Assertions.assertThat;

import org.cours.web.VoitureController;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Classe de test principale de l'application.
 * 
 * @SpringBootTest : charge le contexte COMPLET de l'application Spring Boot.
 * C'est un test d'intégration — il vérifie que tout le contexte démarre sans erreur.
 * 
 * Note : on utilise JUnit 5 (jupiter) ici, donc pas besoin de @RunWith.
 * Spring Boot 2.x+ utilise automatiquement l'extension JUnit 5.
 */
@SpringBootTest
class SpringDataRestApplicationTests {

    // Spring injecte automatiquement le contrôleur ici
    @Autowired
    VoitureController voitureController;

    /**
     * Test : le contexte Spring se charge-t-il correctement ?
     * Si voitureController n'est pas null, ça veut dire que :
     * - Spring Boot a démarré sans erreur
     * - Le composant VoitureController a été trouvé et injecté
     */
    @Test
    void contextLoads() {
        assertThat(voitureController).isNotNull();
    }
}
