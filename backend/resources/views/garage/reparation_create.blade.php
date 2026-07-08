@extends('base')

@section('title', 'Enregistrer une Réparation')

@section('content')
<div class="card shadow-sm p-4 max-width-600 mx-auto">
    <h3 class="mb-4">Enregistrer une nouvelle intervention</h3>

    <form action="{{ route('web.reparations.store') }}" method="POST">
        @csrf

        <div class="mb-3">
            <label for="vehicule_id" class="form-label fw-bold">Véhicule concerné</label>
            <select name="vehicule_id" id="vehicule_id" class="form-select" required>
                <option value="">-- Choisir un véhicule --</option>
                @foreach($vehicules as $vehicule)
                    <option value="{{ $vehicule->id }}">{{ $vehicule->marque }} {{ $vehicule->modele }} ({{ $vehicule->immatriculation }})</option>
                @endforeach
            </select>
        </div>

        <div class="row">
            <div class="col-md-6 mb-3">
                <label for="date" class="form-label fw-bold">Date de l'intervention</label>
                <input type="date" name="date" id="date" class="form-control" required>
            </div>
            <div class="col-md-6 mb-3">
                <label for="duree_main_oeuvre" class="form-label fw-bold">Durée M.O. (heures)</label>
                <input type="number" name="duree_main_oeuvre" id="duree_main_oeuvre" class="form-control" min="1" required>
            </div>
        </div>

        <div class="mb-3">
            <label for="objet_reparation" class="form-label fw-bold">Description de la panne / réparation</label>
            <textarea name="objet_reparation" id="objet_reparation" rows="3" class="form-control" placeholder="Détails de l'intervention..." required></textarea>
        </div>

        <div class="mb-4">
            <label class="form-label fw-bold d-block">Techniciens affectés</label>
            <div class="row bg-white p-3 rounded border mx-0" style="max-height: 150px; overflow-y: auto;">
                @foreach($techniciens as $technicien)
                    <div class="col-md-6 form-check mb-2">
                        <input class="form-check-input" type="checkbox" name="techniciens[]" value="{{ $technicien->id }}" id="tech-{{ $technicien->id }}">
                        <label class="form-check-label" href="#tech-{{ $technicien->id }}">
                            {{ $technicien->prenom }} {{ $technicien->nom }} <small class="text-muted">({{ $technicien->specialite }})</small>
                        </label>
                    </div>
                @endforeach
            </div>
            @error('techniciens')
                <small class="text-danger">{{ $message }}</small>
            @enderror
        </div>

        <button type="submit" class="btn btn-success w-100 py-2 fw-bold">Enregistrer l'intervention</button>
    </form>
</div>
@endsection