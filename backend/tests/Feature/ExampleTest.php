<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function la_route_principale_des_vehicules_repond_correctement()
    {
        
        $response = $this->getJson('/api/vehicules');

        
        $response->assertStatus(200);
    }
}