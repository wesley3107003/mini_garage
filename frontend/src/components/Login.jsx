import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur(null);
        setLoading(true);
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
            
            if (response.data.success) {
                onLoginSuccess(response.data.user);
            }
        } catch (err) {
            setErreur('Email ou mot de passe incorrect.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', 
            fontFamily: 'system-ui, -apple-system, sans-serif',
            margin: 0,
            padding: '20px',
            boxSizing: 'border-box'
        }}>
            {/* Conteneur principal Verre dépoli */}
            <div style={{ 
                width: '100%', 
                maxWidth: '420px', 
                backgroundColor: 'rgba(255, 255, 255, 0.03)', 
                backdropFilter: 'blur(16px)', 
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '16px', 
                padding: '40px 30px', 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                boxSizing: 'border-box'
            }}>
                
                {/* En-tête avec ton Logo et Nom personnalisé ambré */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <img 
                        src="/logo-garage.jpg" 
                        alt="Logo Garage" 
                        style={{ 
                            width: '72px', 
                            height: '72px', 
                            borderRadius: '14px', 
                            objectFit: 'cover',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
                            marginBottom: '16px',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }} 
                    />
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#ffffff', letterSpacing: '-0.5px' }}>
                        Espace Connexion
                    </h2>
                    <p style={{ 
                        margin: '6px 0 0 0', 
                        color: '#fbbf24', // Nouvelle teinte ambrée chaleureuse et lisible
                        fontSize: '15px', 
                        fontWeight: '500', 
                        letterSpacing: '0.5px' 
                    }}>
                        Garage Wesley Marc
                    </p>
                </div>
                
                {/* Message d'erreur */}
                {erreur && (
                    <div style={{ 
                        marginBottom: '24px', 
                        padding: '12px 16px', 
                        borderRadius: '12px', 
                        backgroundColor: 'rgba(239, 68, 68, 0.1)', 
                        border: '1px solid rgba(239, 68, 68, 0.2)', 
                        color: '#f87171', 
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <svg style={{ width: '16px', height: '16px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{erreur}</span>
                    </div>
                )}
                
                {/* Formulaire */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Champ Email */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '12px', fontWeight: '500', color: '#cbd5e1', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                            Adresse Email
                        </label>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', display: 'flex' }}>
                                <svg style={{ width: '16px', height: '16px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                                </svg>
                            </span>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                                placeholder="nom@exemple.com"
                                style={{ 
                                    width: '100%', 
                                    padding: '12px 14px 12px 40px', 
                                    borderRadius: '12px', 
                                    border: '1px solid rgba(255, 255, 255, 0.06)', 
                                    backgroundColor: 'rgba(2, 6, 23, 0.4)', 
                                    color: '#ffffff',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }} 
                            />
                        </div>
                    </div>
                    
                    {/* Champ Mot de passe */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '12px', fontWeight: '500', color: '#cbd5e1', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                            Mot de passe
                        </label>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', display: 'flex' }}>
                                <svg style={{ width: '16px', height: '16px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </span>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                placeholder="••••••••"
                                style={{ 
                                    width: '100%', 
                                    padding: '12px 14px 12px 40px', 
                                    borderRadius: '12px', 
                                    border: '1px solid rgba(255, 255, 255, 0.06)', 
                                    backgroundColor: 'rgba(2, 6, 23, 0.4)', 
                                    color: '#ffffff',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }} 
                            />
                        </div>
                    </div>
                    
                    {/* Bouton Connexion */}
                    <button 
                        type="submit" 
                        disabled={loading}
                        style={{ 
                            width: '100%', 
                            padding: '14px', 
                            background: 'linear-gradient(90deg, #4f46e5 0%, #6366f1 100%)', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '12px', 
                            cursor: loading ? 'not-allowed' : 'pointer', 
                            fontSize: '15px', 
                            fontWeight: '500',
                            boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.2)',
                            opacity: loading ? 0.7 : 1,
                            marginTop: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                    >
                        {loading ? (
                            <>
                                <div style={{
                                    width: '16px',
                                    height: '16px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTopColor: '#ffffff',
                                    borderRadius: '50%',
                                    animation: 'spin 0.8s linear infinite'
                                }} />
                                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                                <span>Vérification...</span>
                            </>
                        ) : (
                            <span>Se connecter</span>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;