<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User; 
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Administrateur
        User::create([
            'name' => 'Marc Admin',
            'email' => 'admin@garage.com',
            'password' => Hash::make('password123'),
            'role' => 'admin',
        ]);

        // Réparateur
        User::create([
            'name' => 'Emmanuel Réparateur',
            'email' => 'reparateur@garage.com',
            'password' => Hash::make('password123'),
            'role' => 'reparateur',
        ]);
    }
}