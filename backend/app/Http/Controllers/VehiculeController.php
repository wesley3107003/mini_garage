<?php

namespace App\Http\Controllers;

use App\Models\Vehicule;
use Illuminate\Http\Request;

class VehiculeController extends Controller
{
    public function index() {
        return response()->json(Vehicule::all(), 200);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'immatriculation' => 'required|unique:vehicules',
            'marque'          => 'required|string',
            'modele'          => 'required|string',
            'annee'           => 'required|integer|between:1900,2030',
            'image'           => 'nullable|string', // URL de l'image de la voiture
            'couleur'         => 'nullable|string',
            'kilometrage'     => 'nullable|integer',
            'carrosserie'     => 'nullable|string',
            'energie'         => 'nullable|string',
            'boite'           => 'nullable|string',
        ]);

        // Valeurs par défaut si non fournies
        $validated['couleur'] = $validated['couleur'] ?? 'Non spécifiée';
        $validated['kilometrage'] = $validated['kilometrage'] ?? 0;
        $validated['carrosserie'] = $validated['carrosserie'] ?? 'Standard';
        $validated['energie'] = $validated['energie'] ?? 'Essence';
        $validated['boite'] = $validated['boite'] ?? 'Manuelle';

        $vehicule = Vehicule::create($validated);
        return response()->json($vehicule, 201);
    }

    public function show(Vehicule $vehicule) {
        return response()->json($vehicule, 200);
    }

    public function update(Request $request, Vehicule $vehicule) {
        $validated = $request->validate([
            'immatriculation' => 'sometimes|required|unique:vehicules,immatriculation,' . $vehicule->id,
            'marque'          => 'sometimes|required|string',
            'modele'          => 'sometimes|required|string',
            'annee'           => 'sometimes|required|integer|between:1900,2030',
            'image'           => 'nullable|string',
        ]);

        $vehicule->update($request->all()); 
        return response()->json($vehicule, 200);
    }

    public function destroy(Vehicule $vehicule) {
        $vehicule->delete(); 
        return response()->json(['message' => 'Supprimé avec succès'], 200);
    }
}