package org.cours.modele;

import javax.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;

/**
 * Entité Voiture : représente une voiture dans le système.
 * 
 * @Entity : indique que cette classe est une entité JPA mappée à une table en BD.
 * @Data : Lombok génère automatiquement getters, setters, toString, equals, hashCode.
 * @NoArgsConstructor : constructeur sans arguments (requis par JPA).
 * @RequiredArgsConstructor : constructeur avec les champs annotés @NonNull.
 */
@Entity
@Data
@NoArgsConstructor
@RequiredArgsConstructor
public class Voiture {

    // Clé primaire auto-générée
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    // Marque de la voiture (ex: Toyota, Ford, Honda)
    @NonNull
    private String marque;

    // Modèle de la voiture (ex: Corolla, Fiesta, CRV)
    @NonNull
    private String modele;

    // Couleur de la voiture
    @NonNull
    private String couleur;

    // Numéro d'immatriculation unique
    @NonNull
    private String immatricule;

    // Année de fabrication
    @NonNull
    private int annee;

    // Prix de la voiture en dirhams
    @NonNull
    private int prix;

    /**
     * Relation ManyToOne avec Proprietaire :
     * - Plusieurs voitures peuvent appartenir à un seul propriétaire.
     * - FetchType.LAZY : le propriétaire n'est chargé que quand on y accède.
     * - @JoinColumn : spécifie la colonne de jointure dans la table Voiture.
     * - @JsonIgnore : évite la boucle infinie de sérialisation JSON
     *   (Voiture -> Proprietaire -> Voitures -> Proprietaire -> ...)
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "proprietaire")
    private Proprietaire proprietaire;

    /**
     * Constructeur complet incluant le propriétaire.
     * Utilisé dans le CommandLineRunner pour créer des données de test.
     */
    public Voiture(String marque, String modele, String couleur,
                   String immatricule, int annee, int prix,
                   Proprietaire proprietaire) {
        this.marque = marque;
        this.modele = modele;
        this.couleur = couleur;
        this.immatricule = immatricule;
        this.annee = annee;
        this.prix = prix;
        this.proprietaire = proprietaire;
    }
}
