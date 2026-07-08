<?php

namespace App\Http\Controllers;

use App\Models\Technicien;
use Illuminate\Http\Request;

class TechnicienController extends Controller
{
    
    public function index() {
        return response()->json(Technicien::all(), 200);
    }

    
    public function store(Request $request) {
        $validated = $request->validate([
            'nom' => 'required|string',
            'prenom' => 'required|string',
            'specialite' => 'required|string',
        ]);

        $technicien = Technicien::create($validated);
        return response()->json($technicien, 201);
    }

    
    public function show(Technicien $technicien) {
        return response()->json($technicien, 200);
    }

    
    public function update(Request $request, Technicien $technicien) {
        $technicien->update($request->all());
        return response()->json($technicien, 200);
    }

    
    public function destroy(Technicien $technicien) {
        $technicien->delete();
        return response()->json(['message' => 'Technicien supprimé avec succès'], 200);
    }
}