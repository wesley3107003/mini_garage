<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Vehicule>
 */
class VehiculeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
        'immatriculation' => strtoupper(fake()->bothify('??-###-??')),
        'marque' => fake()->randomElement(['Toyota', 'Mercedes', 'Hyundai', 'Ford', 'Nissan']),
        'modele' => fake()->word(),
        'couleur' => fake()->safeColorName(),
        'annee' => fake()->numberBetween(2010, 2025),
        'kilometrage' => fake()->numberBetween(10000, 250000),
        'carrosserie' => fake()->randomElement(['Berline', 'SUV', 'Pick-up']),
        'energie' => fake()->randomElement(['Essence', 'Diesel', 'Hybride']),
        'boite' => fake()->randomElement(['Automatique', 'Manuelle']),
        ];
    }
}
