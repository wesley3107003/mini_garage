<?php
namespace App\Http\Controllers;

use App\Models\Vehicule;
use App\Models\Reparation;
use App\Models\Technicien;
use Illuminate\Http\Request;

class WebGarageController extends Controller
{
    public function indexVehicules(Request $request) {
        $search = $request->input('search');
        $vehicules = Vehicule::when($search, function($query, $search) {
            return $query->where('marque', 'LIKE', "%{$search}%")
                         ->orWhere('immatriculation', 'LIKE', "%{$search}%");
        })->paginate(5); 
        return view('garage.vehicules_index', compact('vehicules', 'search'));
    }

    public function indexReparations(Request $request) {
        $vehiculeId = $request->query('vehicule_id');
        if (!$vehiculeId) return redirect()->route('web.vehicules');
        $vehicule = Vehicule::with('reparations')->findOrFail($vehiculeId);
        return view('garage.reparations_index', [
            'vehicule' => $vehicule,
            'reparations' => $vehicule->reparations
        ]);
    }

    public function createReparation() {
        $vehicules = Vehicule::all();
        $techniciens = Technicien::all();
        return view('garage.reparation_create', compact('vehicules', 'techniciens'));
    }

    public function storeReparation(Request $request) {
        $validated = $request->validate([
            'vehicule_id' => 'required|exists:vehicules,id',
            'date' => 'required|date',
            'duree_main_oeuvre' => 'required|integer',
            'objet_reparation' => 'required|string',
            'techniciens' => 'required|array' 
        ]);
        $reparation = Reparation::create($validated);
        $reparation->techniciens()->sync($request->input('techniciens'));
        return redirect()->route('web.vehicules')->with('success', 'Réparation enregistrée avec succès !');
    }
}