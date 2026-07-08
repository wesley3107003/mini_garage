<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        // On récupère temporairement l'utilisateur ou le paramètre envoyé dans la requête de test
        // Pour une API simple, on vérifie si le rôle correspond à celui attendu
        $userRole = $request->header('X-User-Role'); 

        if ($userRole !== $role) {
            return response()->json([
                'success' => false,
                'message' => 'Accès refusé : Privilèges insuffisants.'
            ], 403);
        }

        return $next($request);
    }
}