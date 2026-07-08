<?php
use App\Http\Controllers\WebGarageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [WebGarageController::class, 'indexVehicules'])->name('web.vehicules');
Route::get('/reparations', [WebGarageController::class, 'indexReparations'])->name('web.reparations.index');
Route::get('/reparations/create', [WebGarageController::class, 'createReparation'])->name('web.reparations.create');
Route::post('/reparations', [WebGarageController::class, 'storeReparation'])->name('web.reparations.store');