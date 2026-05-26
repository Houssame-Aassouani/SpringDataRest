package org.cours.web;

import lombok.Data;

@Data
public class VoitureRequest {
    private String marque;
    private String modele;
    private String couleur;
    private String immatricule;
    private int annee;
    private int prix;
    private Long proprietaireId;
}
