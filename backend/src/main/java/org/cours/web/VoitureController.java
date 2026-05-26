package org.cours.web;

import org.cours.modele.Proprietaire;
import org.cours.modele.ProprietaireRepo;
import org.cours.modele.Voiture;
import org.cours.modele.VoitureRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * Contrôleur REST pour l'entité Voiture.
 * 
 * @RestController : combine @Controller + @ResponseBody.
 *   Les valeurs retournées par les méthodes sont automatiquement
 *   sérialisées en JSON dans le corps de la réponse HTTP.
 * 
 * @CrossOrigin : autorise les requêtes provenant d'un autre domaine (ex: React sur port 3000).
 *   Sans cette annotation, le navigateur bloque les requêtes CORS.
 */
@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class VoitureController {

    // Injection automatique du repository pour accéder aux données
    @Autowired
    private VoitureRepo voitureRepo;

    @Autowired
    private ProprietaireRepo proprietaireRepo;

    /**
     * Endpoint GET /voitures
     * Retourne la liste de toutes les voitures de la base de données.
     * 
     * @RequestMapping : mappe cette méthode à l'URL "/voitures".
     * Par défaut, accepte toutes les méthodes HTTP (GET, POST, etc.).
     * Ici, on l'utilise principalement pour GET.
     */
    @GetMapping("/voitures")
    public Iterable<Voiture> getVoitures() {
        return voitureRepo.findAll();
    }

    @GetMapping("/voitures/{id}")
    public ResponseEntity<Voiture> getVoiture(@PathVariable Long id) {
        return voitureRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/voitures")
    public ResponseEntity<Voiture> createVoiture(@RequestBody VoitureRequest request) {
        Voiture voiture = new Voiture();
        applyRequest(voiture, request);
        return ResponseEntity.ok(voitureRepo.save(voiture));
    }

    @PutMapping("/voitures/{id}")
    public ResponseEntity<Voiture> updateVoiture(@PathVariable Long id, @RequestBody VoitureRequest request) {
        return voitureRepo.findById(id)
                .map(existingVoiture -> {
                    applyRequest(existingVoiture, request);
                    return ResponseEntity.ok(voitureRepo.save(existingVoiture));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/voitures/{id}")
    public ResponseEntity<Void> deleteVoiture(@PathVariable Long id) {
        if (!voitureRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        voitureRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private void applyRequest(Voiture voiture, VoitureRequest request) {
        voiture.setMarque(request.getMarque());
        voiture.setModele(request.getModele());
        voiture.setCouleur(request.getCouleur());
        voiture.setImmatricule(request.getImmatricule());
        voiture.setAnnee(request.getAnnee());
        voiture.setPrix(request.getPrix());
        voiture.setProprietaire(findProprietaire(request.getProprietaireId()));
    }

    private Proprietaire findProprietaire(Long proprietaireId) {
        if (proprietaireId == null) {
            return null;
        }

        return proprietaireRepo.findById(proprietaireId).orElse(null);
    }
}
