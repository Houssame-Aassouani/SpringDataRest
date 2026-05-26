package org.cours.web;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Statistics {
    private long totalVoitures;
    private long totalProprietaires;
    private double prixMoyen;
    private int anneeMoyenne;
    private Map<String, Long> voituresParMarque;
    private Map<String, Long> voituresParCouleur;
    private Map<Integer, Long> voituresParAnnee;
}
