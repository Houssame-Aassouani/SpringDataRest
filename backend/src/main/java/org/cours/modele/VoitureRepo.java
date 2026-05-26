package org.cours.modele;

import java.util.List;
import java.util.Map;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

/**
 * Repository pour l'entité Voiture.
 * 
 * - CrudRepository<Voiture, Long> : fournit les opérations CRUD de base
 *   (save, findById, findAll, deleteById, etc.)
 */
public interface VoitureRepo extends CrudRepository<Voiture, Long> {

    /**
     * Recherche les voitures par modèle.
     * Endpoint auto-généré : /api/voitures/search/findByModele?modele=Corolla
     * 
     * @Param("modele") : lie le paramètre de la requête HTTP au paramètre de la méthode.
     */
    List<Voiture> findByModele(@Param("modele") String modele);

    /**
     * Recherche les voitures par couleur.
     * Endpoint auto-généré : /api/voitures/search/findByCouleur?couleur=Rouge
     */
    List<Voiture> findByCouleur(@Param("couleur") String couleur);

    /**
     * Compte le nombre de voitures par marque.
     */
    @Query("SELECT v.marque, COUNT(v) FROM Voiture v GROUP BY v.marque")
    List<Object[]> countByMarque();

    /**
     * Compte le nombre de voitures par couleur.
     */
    @Query("SELECT v.couleur, COUNT(v) FROM Voiture v GROUP BY v.couleur")
    List<Object[]> countByCouleur();

    /**
     * Compte le nombre de voitures par année.
     */
    @Query("SELECT v.annee, COUNT(v) FROM Voiture v GROUP BY v.annee ORDER BY v.annee")
    List<Object[]> countByAnnee();

    /**
     * Calcule le prix moyen des voitures.
     */
    @Query("SELECT AVG(v.prix) FROM Voiture v")
    Double averagePrix();

    /**
     * Calcule l'année moyenne des voitures.
     */
    @Query("SELECT AVG(v.annee) FROM Voiture v")
    Double averageAnnee();
}
