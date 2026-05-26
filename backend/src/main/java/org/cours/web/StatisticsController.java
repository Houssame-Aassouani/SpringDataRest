package org.cours.web;

import org.cours.modele.ProprietaireRepo;
import org.cours.modele.VoitureRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class StatisticsController {

    @Autowired
    private VoitureRepo voitureRepo;

    @Autowired
    private ProprietaireRepo proprietaireRepo;

    @GetMapping("/statistics")
    public Statistics getStatistics() {
        Statistics stats = new Statistics();

        // Basic counts
        stats.setTotalVoitures(voitureRepo.count());
        stats.setTotalProprietaires(proprietaireRepo.count());

        // Average values
        Double avgPrix = voitureRepo.averagePrix();
        stats.setPrixMoyen(avgPrix != null ? avgPrix : 0.0);

        Double avgAnnee = voitureRepo.averageAnnee();
        stats.setAnneeMoyenne(avgAnnee != null ? avgAnnee.intValue() : 0);

        // Cars by brand
        Map<String, Long> voituresParMarque = new HashMap<>();
        List<Object[]> marqueCounts = voitureRepo.countByMarque();
        for (Object[] row : marqueCounts) {
            voituresParMarque.put((String) row[0], (Long) row[1]);
        }
        stats.setVoituresParMarque(voituresParMarque);

        // Cars by color
        Map<String, Long> voituresParCouleur = new HashMap<>();
        List<Object[]> couleurCounts = voitureRepo.countByCouleur();
        for (Object[] row : couleurCounts) {
            voituresParCouleur.put((String) row[0], (Long) row[1]);
        }
        stats.setVoituresParCouleur(voituresParCouleur);

        // Cars by year
        Map<Integer, Long> voituresParAnnee = new HashMap<>();
        List<Object[]> anneeCounts = voitureRepo.countByAnnee();
        for (Object[] row : anneeCounts) {
            voituresParAnnee.put((Integer) row[0], (Long) row[1]);
        }
        stats.setVoituresParAnnee(voituresParAnnee);

        return stats;
    }
}
