package org.cours;

import static org.assertj.core.api.Assertions.assertThat;

import org.cours.modele.Voiture;
import org.cours.modele.VoitureRepo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

/**
 * Classe de test pour le repository VoitureRepo.
 * 
 * @DataJpaTest : configure automatiquement une base H2 en mémoire pour les tests.
 * Même si ton application utilise PostgreSQL en production, les TESTS tournent sur H2.
 * C'est le principe : on ne touche JAMAIS à la vraie base de données pendant les tests.
 * 
 * TestEntityManager : utilitaire Spring Boot pour persister des entités dans les tests.
 * 
 * Note : @RunWith(SpringRunner.class) n'est PAS nécessaire avec JUnit 5 (Jupiter).
 */
@DataJpaTest
public class VoitureRepoTest {

    // Permet de persister des entités directement dans la base H2 de test
    @Autowired
    private TestEntityManager entityManager;

    // Le repository qu'on veut tester
    @Autowired
    VoitureRepo voitureRepo;

    /**
     * Test : peut-on ajouter une voiture ?
     * 1. Crée un objet Voiture
     * 2. Le persiste en base H2 (en mémoire)
     * 3. Vérifie que l'ID a été auto-généré (donc l'insertion a marché)
     */
    @Test
    public void ajouterVoiture() {
        Voiture voiture = new Voiture("MiolaCar", "Uber", "Blanche", "M-2020", 2021, 180000);
        entityManager.persistAndFlush(voiture);
        assertThat(voiture.getId()).isNotNull();
    }

    /**
     * Test : peut-on supprimer toutes les voitures ?
     * 1. Insère 2 voitures
     * 2. Appelle deleteAll()
     * 3. Vérifie que la liste est vide
     */
    @Test
    public void supprimerVoiture() {
        entityManager.persistAndFlush(
                new Voiture("MiolaCar", "Uber", "Blanche", "M-2020", 2021, 180000));
        entityManager.persistAndFlush(
                new Voiture("MiniCooper", "Uber", "Rouge", "C-2020", 2021, 180000));

        voitureRepo.deleteAll();
        assertThat(voitureRepo.findAll()).isEmpty();
    }
}
