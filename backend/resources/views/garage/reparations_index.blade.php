@extends('base')
@section('title', 'Historique')

@section('content')
<div class="mb-4"><a href="{{ route('web.vehicules') }}" class="btn btn-secondary btn-sm">➔ Retour</a></div>
<div class="card shadow-sm">
    <div class="card-header bg-dark text-white">
        <h4 class="mb-0">Historique des réparations : {{ $vehicule->marque }} - {{ $vehicule->modele }} ({{ $vehicule->immatriculation }})</h4>
    </div>
    <div class="card-body">
        @if($reparations->isEmpty())
            <div class="alert alert-warning mb-0">Aucune réparation enregistrée.</div>
        @else
            <table class="table table-striped align-middle">
                <thead class="table-dark">
                    <tr><th>Date</th><th>Description / Objet</th><th>Statut</th></tr>
                </thead>
                <tbody>
                    @foreach($reparations as $reparation)
                        <tr>
                            <td>{{ \Carbon\Carbon::parse($reparation->date)->format('d/m/Y') }}</td>
                            <td>{{ $reparation->objet_reparation }}</td>
                            <td><span class="badge bg-success">Validée</span></td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @endif
    </div>
</div>
@endsection