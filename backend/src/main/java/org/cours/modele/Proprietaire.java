package org.cours.modele;

import javax.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;

/**
 * Entité Proprietaire : représente le propriétaire d'une ou plusieurs voitures.
 * 
 * La relation OneToMany avec Voiture signifie qu'un propriétaire peut posséder
 * plusieurs voitures (côté "One" de la relation).
 */
@Entity
@Data
@NoArgsConstructor
@RequiredArgsConstructor
public class Proprietaire {

    // Clé primaire auto-générée
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    // Nom du propriétaire
    @NonNull
    private String nom;

    // Prénom du propriétaire
    @NonNull
    private String prenom;

    /**
     * Relation OneToMany avec Voiture :
     * - Un propriétaire possède plusieurs voitures.
     * - cascade = ALL : les opérations (persist, merge, remove) sont propagées aux voitures.
     * - mappedBy = "proprietaire" : le champ 'proprietaire' dans Voiture gère la relation.
     * - @JsonIgnore : empêche la boucle infinie de sérialisation JSON.
     */
    @OneToMany(cascade = CascadeType.ALL, mappedBy = "proprietaire")
    @JsonIgnore
    private List<Voiture> voitures;
}
