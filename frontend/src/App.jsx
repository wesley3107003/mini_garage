import React, { useState } from 'react';
import Login from './components/Login';
import ListeVehicules from "./components/VehiculesList";

function App() {
    const [user, setUser] = useState(null); // Contient null si non connecté, ou { name, role, email }

    if (!user) {
        return <Login onLoginSuccess={(userData) => setUser(userData)} />;
    }

    // Gestion de la déconnexion
    const handleLogout = () => {
        setUser(null);
    };

    return (
        <div style={{ 
            backgroundColor: '#0f172a', 
            minHeight: '100vh', 
            margin: 0, 
            padding: 0, 
            fontFamily: 'system-ui, -apple-system, sans-serif' 
        }}>
            {/* Corps principal de l'application */}
            <main>
                {/* 🛡️ Alerte d'administration discrète et intégrée au thème sombre si l'utilisateur est admin */}
                {user.role === 'admin' && (
                    <div style={{ 
                        padding: '12px 20px', 
                        background: 'rgba(59, 130, 246, 0.1)', 
                        color: '#60a5fa', 
                        borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
                        textAlign: 'center',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}>
                        🛡️ Mode Administrateur : Vous possédez les privilèges requis pour modifier ou supprimer des fiches.
                    </div>
                )}
                
                {/* On passe le rôle, le nom de l'utilisateur et la fonction de déconnexion */}
                <ListeVehicules 
                    role={user.role} 
                    userName={user.name} 
                    onLogout={handleLogout} 
                />
            </main>
        </div>
    );
}

export default App;