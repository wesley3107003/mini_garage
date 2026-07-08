@extends('base') 
@section('title', 'Liste des Véhicules')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h2>Gestion du Parc Automobile</h2>
    <a href="{{ route('web.reparations.create') }}" class="btn btn-primary">Ajouter une réparation</a>
</div>

<form action="{{ route('web.vehicules') }}" method="GET" class="row g-2 mb-4">
    <div class="col-md-9">
        <input type="text" name="search" class="form-control" placeholder="Rechercher par marque ou immatriculation..." value="{{ $search ?? '' }}">
    </div>
    <div class="col-md-3">
        <button type="submit" class="btn btn-dark w-100">Filtrer</button>
    </div>
</form>

<div class="row">
    @foreach($vehicules as $vehicule) 
        <div class="col-md-4 mb-3">
            <div class="card h-100 shadow-sm">
                <div class="card-header bg-secondary text-white fw-bold">
                    {{ $vehicule->immatriculation }}
                </div>
                <div class="card-body">
                    <h5 class="card-title">{{ $vehicule->marque }} - {{ $vehicule->modele }}</h5>
                    <p class="card-text mb-1"><strong>Énergie :</strong> {{ $vehicule->energie }} | <strong>Boîte :</strong> {{ $vehicule->boite }}</p>
                    <p class="card-text"><strong>Kilométrage :</strong> {{ number_format($vehicule->kilometrage, 0, ',', ' ') }} km</p>
                </div>
                
                <div class="card-footer bg-transparent border-top-0">
                    <a href="{{ route('web.reparations.index') }}?vehicule_id={{ $vehicule->id }}" class="badge bg-info text-dark text-decoration-none py-2 px-3">
                        {{ $vehicule->reparations->count() }} Réparation(s) ➔
                    </a>
                </div>
            </div>
        </div>
    @endforeach
</div>

<div class="mt-4">
    {{ $vehicules->appends(['search' => $search ?? ''])->links('pagination::bootstrap-5') }}
</div>
@endsection