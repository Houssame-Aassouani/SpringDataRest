package org.cours.modele;

import org.springframework.data.repository.CrudRepository;

/**
 * Repository pour l'entité Proprietaire.
 * 
 * CrudRepository fournit les opérations CRUD basiques :
 * - save() : créer ou mettre à jour un propriétaire
 * - findById() : chercher par ID
 * - findAll() : récupérer tous les propriétaires
 * - deleteById() : supprimer par ID
 */
public interface ProprietaireRepo extends CrudRepository<Proprietaire, Long> {
}
