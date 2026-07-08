<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ActiviteCinqTest extends TestCase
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
    public function route_principale_accessible()
    {
        
        $response = $this->getJson('/api/vehicules');

        
        $response->assertStatus(200);
    }
}