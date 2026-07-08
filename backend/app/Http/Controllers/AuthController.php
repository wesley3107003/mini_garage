<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validation des champs du formulaire
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // 2. Tentative de connexion
        if (Auth::attempt($credentials)) {
            $user = Auth::user();
            
            // 3. Connexion réussie : on renvoie les infos et le rôle à React
            return response()->json([
                'success' => true,
                'user' => [
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role
                ]
            ], 200);
        }

        // 4. Échec de la connexion
        return response()->json([
            'success' => false,
            'message' => 'Identifiants incorrects.'
        ], 401);
    }
}