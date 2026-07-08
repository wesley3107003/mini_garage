<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\Vehicule;

class VehicleApiTest extends TestCase
{
    
    use RefreshDatabase;

    /**
     * Configuration initiale de l'environnement de test.
     */
    protected function setUp(): void
    {
        parent::setUp();
        
        
        config(['database.default' => 'sqlite']);
        config(['database.connections.sqlite.database' => ':memory:']);
        
        
        $this->artisan('migrate');
    }

    /** @test */
    public function elle_peut_lister_les_vehicules_au_format_json()
    {
        // 1. ARRANGEMENT : Création des données de test
        Vehicule::create([
            'marque' => 'Toyota',
            'modele' => 'Corolla',
            'immatriculation' => 'KIN-1234-AA',
            'annee' => 2018
        ]);

        // 2. ACT : Appel HTTP via la route relative (évite les bugs d'URL absolues en test)
        $response = $this->getJson('/api/vehicules');

        // 3. ASSERT : Vérifications
        $response->assertStatus(200);
        
        $response->assertJsonFragment([
            'marque' => 'Toyota',
            'immatriculation' => 'KIN-1234-AA',
        ]);
    }
}