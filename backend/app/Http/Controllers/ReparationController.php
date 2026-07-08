<?php

namespace App\Http\Controllers;

use App\Models\Reparation;
use Illuminate\Http\Request;

class ReparationController extends Controller
{
    // 1. Charge les réparations globales ou filtrées par véhicule
    public function index(Request $request) 
    {
        $query = Reparation::with(['vehicule', 'techniciens']);
        
        // Filtrage par véhicule pour éviter les lignes rouges sur React
        if ($request->has('vehicule_id')) {
            $query->where('vehicule_id', $request->vehicule_id);
        }

        return response()->json($query->get(), 200);
    }

    // 2. Enregistre l'intervention en s'adaptant de manière ultra-souple à React et Blade
    public function store(Request $request) 
    {
        // Validation tolérante pour accepter les ID numériques et éviter le plantage
        $request->validate([
            'vehicule_id' => 'required',
            'description' => 'required|string', 
            'cout'        => 'required', 
            'statut'      => 'required|string',
        ]);

        // Extraction et sécurisation des valeurs (gestion des fallbacks pour la BDD)
        $vehiculeId = intval($request->vehicule_id);
        $description = $request->description;
        $cout = floatval($request->cout);
        $statut = $request->statut;

        // Création robuste : on mappe manuellement pour s'adapter à toutes les versions de tes migrations
        $reparation = Reparation::create([
            'vehicule_id'        => $vehiculeId,
            'description'        => $description,
            'objet_reparation'   => $request->objet_reparation ?? $description,
            'cout'               => $cout,
            'cout_estime'        => $cout, // Au cas où ta colonne s'appelle ainsi
            'statut'             => $statut,
            'date'               => $request->date ?? now()->toDateString(),
            'date_intervention'  => $request->date_intervention ?? now(),
            'duree_main_oeuvre'  => $request->duree_main_oeuvre ?? 1,
        ]);
        
        return response()->json($reparation, 201);
    }

    public function show(Reparation $reparation) 
    {
        return response()->json($reparation->load(['vehicule', 'techniciens']), 200);
    }

    public function update(Request $request, Reparation $reparation) 
    {
        $reparation->update($request->all());
        return response()->json($reparation, 200);
    }

    public function destroy(Reparation $reparation) 
    {
        $reparation->delete();
        return response()->json(['message' => 'Réparation supprimée avec succès'], 200);
    }
}