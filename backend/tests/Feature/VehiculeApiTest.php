<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VehiculeApiTest extends TestCase
{
    use RefreshDatabase; // Cette ligne vide proprement la base de données de test à chaque essai

    /** @test */
    public function un_formulaire_de_vehicule_vide_doit_etre_refuse()
    {
        // On envoie une requête POST vide à ton API resource 'vehicules'
        $response = $this->postJson('/api/vehicules', []);

        // On attend un code d'erreur HTTP 422 (Erreur de validation de formulaire)
        $response->assertStatus(422);
    }
}