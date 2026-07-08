<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Reparation>
 */
class ReparationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'vehicule_id' => \App\Models\Vehicule::factory(),
            'date' => fake()->date(),
            'duree_main_oeuvre' => fake()->numberBetween(1, 8), 
            'objet_reparation' => fake()->sentence(5),
        ];
    }
}
