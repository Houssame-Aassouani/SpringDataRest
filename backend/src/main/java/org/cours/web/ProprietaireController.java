package org.cours.web;

import org.cours.modele.Proprietaire;
import org.cours.modele.ProprietaireRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class ProprietaireController {

    @Autowired
    private ProprietaireRepo proprietaireRepo;

    @GetMapping("/proprietaires")
    public Iterable<Proprietaire> getProprietaires() {
        return proprietaireRepo.findAll();
    }

    @PostMapping("/proprietaires")
    public ResponseEntity<Proprietaire> createProprietaire(@RequestBody Proprietaire proprietaire) {
        if (isBlank(proprietaire.getNom()) || isBlank(proprietaire.getPrenom())) {
            return ResponseEntity.badRequest().build();
        }

        proprietaire.setId(0);
        return ResponseEntity.ok(proprietaireRepo.save(proprietaire));
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
