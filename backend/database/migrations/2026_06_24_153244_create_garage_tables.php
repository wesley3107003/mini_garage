<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Désactivation des clés pour éviter les erreurs de contraintes lors du nettoyage
        Schema::disableForeignKeyConstraints();

        // Nettoyage préalable pour éviter les conflits de tables déjà existantes
        Schema::dropIfExists('reparation_technicien');
        Schema::dropIfExists('reparations');
        Schema::dropIfExists('techniciens');
        Schema::dropIfExists('vehicules');

        Schema::enableForeignKeyConstraints();

        // 1. Table vehicules
        Schema::create('vehicules', function (Blueprint $table) {
            $table->id();
            $table->string('immatriculation')->unique();
            $table->string('marque');
            $table->string('modele');
            $table->string('couleur');
            $table->integer('annee');
            $table->integer('kilometrage');
            $table->string('carrosserie');
            $table->string('energie');
            $table->string('boite');
            $table->timestamps();
        });

        // 2. Table techniciens
        Schema::create('techniciens', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('prenom');
            $table->string('specialite');
            $table->timestamps();
        });

        // 3. Table reparations (Mise à jour avec les champs requis par ton application)
        Schema::create('reparations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('vehicule_id')->constrained('vehicules')->onDelete('cascade');
            $table->string('objet_reparation')->nullable(); 
            $table->text('description')->nullable(); // Requis par ton formulaire React
            $table->decimal('cout', 10, 2)->default(0.00); // Requis pour les coûts
            $table->string('statut')->default('En cours'); // Requis pour le suivi
            $table->date('date')->nullable();
            $table->integer('duree_main_oeuvre')->default(0);
            $table->timestamps();
        });

        // 4. Table pivot reparation_technicien
        Schema::create('reparation_technicien', function (Blueprint $table) {
            $table->foreignId('reparation_id')->constrained('reparations')->onDelete('cascade');
            $table->foreignId('technicien_id')->constrained('techniciens')->onDelete('cascade');
            $table->primary(['reparation_id', 'technicien_id']);
        });
    }

    public function down(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::dropIfExists('reparation_technicien');
        Schema::dropIfExists('reparations');
        Schema::dropIfExists('techniciens');
        Schema::dropIfExists('vehicules');
        Schema::enableForeignKeyConstraints();
    }
};