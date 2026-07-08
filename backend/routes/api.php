<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\VehiculeController;
use App\Http\Controllers\ReparationController;
use App\Http\Controllers\TechnicienController;
use App\Http\Middleware\CheckRole;
use App\Http\Controllers\RepairsController;

// ⚡ 1. ROUTE D'INITIALISATION / SEEDING (À placer tout en haut pour React)
// Note : Si ton contrôleur utilise une autre méthode (ex: 'initialise'), remplace 'seedGarage' par le bon nom.
Route::post('/seed-garage', [VehiculeController::class, 'seedGarage']);
Route::post('/initialiser', [VehiculeController::class, 'seedGarage']); 

// ⚡ 2. Autres Routes Publiques
Route::get('/vehicles/{vehicle_id}/repairs', [RepairsController::class, 'getVehicleRepairs']);
Route::post('/repairs', [RepairsController::class, 'store']);
Route::post('/login', [AuthController::class, 'login']);

// Véhicules
Route::get('/vehicules', [VehiculeController::class, 'index']);
Route::get('/vehicules/{vehicule}', [VehiculeController::class, 'show']);

Route::middleware([CheckRole::class . ':admin'])->group(function () {
    Route::post('/vehicules', [VehiculeController::class, 'store']);
    Route::put('/vehicules/{vehicule}', [VehiculeController::class, 'update']);
    Route::delete('/vehicules/{vehicule}', [VehiculeController::class, 'destroy']);
});

// Réparations
Route::get('/reparations', [ReparationController::class, 'index']);
Route::get('/reparations/{reparation}', [ReparationController::class, 'show']);
Route::post('/reparations', [ReparationController::class, 'store']); 

Route::middleware([CheckRole::class . ':admin'])->group(function () {
    Route::put('/reparations/{reparation}', [ReparationController::class, 'update']);
    Route::delete('/reparations/{reparation}', [ReparationController::class, 'destroy']);
});

// Techniciens
Route::get('/techniciens', [TechnicienController::class, 'index']);
Route::get('/techniciens/{technicien}', [TechnicienController::class, 'show']);

Route::middleware([CheckRole::class . ':admin'])->group(function () {
    Route::post('/techniciens', [TechnicienController::class, 'store']);
    Route::put('/techniciens/{technicien}', [TechnicienController::class, 'update']);
    Route::delete('/techniciens/{technicien}', [TechnicienController::class, 'destroy']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});