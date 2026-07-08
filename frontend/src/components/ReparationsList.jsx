import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReparationsList = ({ vehiculeId, vehiculeInfo, role, onBack }) => {
    const [reparations, setReparations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [description, setDescription] = useState('');
    const [coût, setCoût] = useState('');
    const [statut, setStatut] = useState('En cours');

    // Récupération des données filtrées par vehicule_id
    const fetchReparations = () => {
        axios.get(`http://127.0.0.1:8000/api/reparations?vehicule_id=${vehiculeId}`, {
            headers: { 
                'X-User-Role': role,
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (Array.isArray(response.data)) {
                setReparations(response.data);
            } else if (response.data && Array.isArray(response.data.data)) {
                setReparations(response.data.data);
            } else {
                setReparations([]);
            }
            setError(null);
            setLoading(false);
        })
        .catch(err => {
            console.error("Erreur fetchReparations:", err);
            setError("Impossible de charger l'historique.");
            setLoading(false);
        });
    };

    // Charger l'historique au montage ou changement de véhicule
    useEffect(() => {
        if (vehiculeId) {
            setLoading(true);
            fetchReparations();
        }
    }, [vehiculeId]);

    // Envoi des données avec conversion propre des types numériques
    const handleAddReparation = (e) => {
        e.preventDefault();

        // AJOUT DE OBJET_REPARATION POUR CORRESPONDRE AU BACKEND
        const payload = {
            vehicule_id: parseInt(vehiculeId, 10),
            description: description.trim(),
            objet_reparation: description.trim(), // On remplit ce champ requis par la table
            cout: parseFloat(coût),
            statut: statut
        };

        axios.post(`http://127.0.0.1:8000/api/reparations`, payload, {
            headers: {
                'X-User-Role': role,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        })
        .then(() => {
            // Nettoyage immédiat du formulaire
            setDescription('');
            setCoût('');
            setStatut('En cours');
            
            // Rechargement direct de l'historique
            fetchReparations();
        })
        .catch(err => {
            console.error("Détails de l'erreur d'enregistrement:", err.response ? err.response.data : err.message);
            const errorMsg = err.response && err.response.data && err.response.data.message 
                ? err.response.data.message 
                : "Erreur lors de l'ajout de l'intervention mécanique.";
            alert(errorMsg);
        });
    };

    // Mise à jour rapide du statut
    const handleUpdateStatut = (id, nouveauStatut) => {
        axios.put(`http://127.0.0.1:8000/api/reparations/${id}`, { statut: nouveauStatut }, {
            headers: {
                'X-User-Role': role,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        })
        .then(() => {
            fetchReparations();
        })
        .catch(err => {
            console.error(err);
            alert("Erreur lors de la mise à jour du statut.");
        });
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 14px',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backgroundColor: 'rgba(2, 6, 23, 0.6)',
        color: '#ffffff',
        fontSize: '14px',
        outline: 'none',
        boxSizing: 'border-box',
        marginBottom: '16px'
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
                <span style={{ fontSize: '15px', color: '#94a3b8' }}>Chargement des données en cours...</span>
            </div>
        );
    }

    return (
        <div style={{ 
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', 
            minHeight: '100vh', 
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            color: '#ffffff',
            margin: 0,
            boxSizing: 'border-box'
        }}>
            
            {/* BARRE DE NAVIGATION */}
            <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', backgroundColor: 'rgba(22, 27, 46, 0.8)', backdropFilter: 'blur(12px)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', height: '70px', display: 'flex', alignItems: 'center' }}>
                    <button 
                        onClick={onBack}
                        style={{
                            padding: '10px 18px',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: '#cbd5e1',
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '10px',
                            cursor: 'pointer'
                        }}
                    >
                        Retour au parc automobile
                    </button>
                </div>
            </div>

            {/* CONTENU PRINCIPAL */}
            <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '40px 20px', boxSizing: 'border-box' }}>
                
                {/* En-tête */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '16px',
                    padding: '24px 30px',
                    marginBottom: '35px',
                    backdropFilter: 'blur(10px)'
                }}>
                    <span style={{ fontSize: '11px', color: '#6366f1', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', display: 'block', marginBottom: '4px' }}>
                        Dossier Technique & Maintenance
                    </span>
                    <h2 style={{ margin: 0, fontSize: '26px', fontWeight: '700', letterSpacing: '-0.5px' }}>
                        Fiche de Suivi : {vehiculeInfo || "Véhicule"}
                    </h2>
                    <p style={{ margin: '6px 0 0 0', color: '#64748b', fontSize: '13px', fontFamily: 'monospace' }}>
                        Code ID : #{vehiculeId}
                    </p>
                </div>

                {/* Grille deux colonnes */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', alignItems: 'start' }}>
                    
                    {/* Formulaire à gauche */}
                    <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '16px',
                        padding: '30px',
                        backdropFilter: 'blur(16px)'
                    }}>
                        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px', color: '#f8fafc' }}>
                            Nouvelle Intervention
                        </h3>
                        
                        <form onSubmit={handleAddReparation}>
                            <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', fontWeight: '600', marginBottom: '6px', textTransform: 'uppercase' }}>
                                Description de la panne / réparation
                            </label>
                            <textarea 
                                placeholder="Ex: Remplacement des plaquettes de frein avant..." 
                                value={description} 
                                onChange={e => setDescription(e.target.value)} 
                                required 
                                rows="3"
                                style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} 
                            />

                            <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', fontWeight: '600', marginBottom: '6px', textTransform: 'uppercase' }}>
                                Coût estimé ($)
                            </label>
                            <input 
                                type="number" 
                                step="0.01"
                                placeholder="Ex: 150" 
                                value={coût} 
                                onChange={e => setCoût(e.target.value)} 
                                required 
                                style={inputStyle} 
                            />

                            <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', fontWeight: '600', marginBottom: '6px', textTransform: 'uppercase' }}>
                                Statut Initial
                            </label>
                            <select 
                                value={statut} 
                                onChange={e => setStatut(e.target.value)} 
                                style={inputStyle}
                            >
                                <option value="En cours">En cours</option>
                                <option value="Terminé">Terminé</option>
                                <option value="En attente de pièces">En attente de pièces</option>
                            </select>

                            <button 
                                type="submit" 
                                style={{ 
                                    width: '100%',
                                    padding: '12px', 
                                    background: 'linear-gradient(90deg, #4f46e5 0%, #6366f1 100%)', 
                                    color: 'white', 
                                    border: 'none', 
                                    borderRadius: '12px', 
                                    cursor: 'pointer', 
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    marginTop: '8px'
                                }}
                            >
                                Enregistrer l'intervention
                            </button>
                        </form>
                    </div>

                    {/* Historique à droite */}
                    <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '16px',
                        padding: '30px',
                        backdropFilter: 'blur(16px)',
                        minHeight: '300px'
                    }}>
                        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                            <span>Historique des travaux</span>
                            <span style={{ fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.06)', padding: '3px 10px', borderRadius: '20px', color: '#cbd5e1' }}>
                                {reparations.length}
                            </span>
                        </h3>

                        {error && <div style={{ color: '#ef4444', marginBottom: '15px', fontSize: '14px' }}>{error}</div>}

                        {reparations.length === 0 ? (
                            <p style={{ color: '#64748b', fontStyle: 'italic', fontSize: '14px', textAlign: 'center', marginTop: '40px' }}>
                                Aucune intervention enregistrée pour ce véhicule.
                            </p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {reparations.map(rep => (
                                    <div 
                                        key={rep.id} 
                                        style={{ 
                                            backgroundColor: 'rgba(2, 6, 23, 0.3)', 
                                            border: '1px solid rgba(255,255,255,0.04)', 
                                            padding: '16px', 
                                            borderRadius: '12px' 
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <span style={{ 
                                                fontSize: '11px', 
                                                fontWeight: '600',
                                                padding: '4px 10px', 
                                                borderRadius: '20px',
                                                textTransform: 'uppercase',
                                                backgroundColor: rep.statut === 'Terminé' ? 'rgba(16, 185, 129, 0.1)' : rep.statut === 'En cours' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                color: rep.statut === 'Terminé' ? '#10b981' : rep.statut === 'En cours' ? '#3b82f6' : '#f59e0b',
                                                border: `1px solid ${rep.statut === 'Terminé' ? 'rgba(16, 185, 129, 0.2)' : rep.statut === 'En cours' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
                                            }}>
                                                {rep.statut}
                                            </span>
                                            <span style={{ fontWeight: '700', color: '#10b981', fontSize: '16px' }}>{rep.cout} $</span>
                                        </div>

                                        <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: '#cbd5e1', lineHeight: '1.5' }}>
                                            {rep.description}
                                        </p>
                                        
                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '10px' }}>
                                            {rep.statut !== 'Terminé' && (
                                                <button 
                                                    onClick={() => handleUpdateStatut(rep.id, 'Terminé')} 
                                                    style={{ padding: '5px 12px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                                                >
                                                    Clôturer
                                                </button>
                                            )}
                                            {rep.statut === 'En cours' && (
                                                <button 
                                                    onClick={() => handleUpdateStatut(rep.id, 'En attente de pièces')} 
                                                    style={{ padding: '5px 12px', backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                                                >
                                                    Mettre en attente
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </main>
        </div>
    );
};

export default ReparationsList;