<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reparation extends Model
{
    use HasFactory;

    // ⚡ CORRECTION : Ajout de TOUTES les colonnes envoyées par React + anciennes colonnes de Blade
    protected $fillable = [
        'vehicule_id',
        'description',
        'cout',
        'statut',
        'date',
        'duree_main_oeuvre',
        'objet_reparation'
    ];

    // Relation : Une réparation appartient à un véhicule
    public function vehicule()
    {
        return $this->belongsTo(Vehicule::class);
    }

    // Relation : Une réparation est réalisée par plusieurs techniciens
    public function techniciens()
    {
        return $this->belongsToMany(Technicien::class, 'reparation_technicien');
    }
}