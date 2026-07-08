import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReparationsList from './ReparationsList';

const VehiculesList = ({ role, userName, onLogout }) => {
    const [vehicules, setVehicules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [currentVehiculeId, setCurrentVehiculeId] = useState(null);

    const [selectedVehiculeId, setSelectedVehiculeId] = useState(null);
    const [selectedVehiculeInfo, setSelectedVehiculeInfo] = useState('');

    // Formulaire States
    const [marque, setMarque] = useState('');
    const [modele, setModele] = useState('');
    const [immatriculation, setImmatriculation] = useState('');
    const [annee, setAnnee] = useState(2026);
    const [image, setImage] = useState('');

    const fetchVehicules = () => {
        axios.get('http://127.0.0.1:8000/api/vehicules', {
            headers: { 
                'X-User-Role': role,
                'Accept': 'application/json'
            }
        })
        .then(response => {
            setVehicules(response.data);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setError("Impossible de charger le parc automobile. Vérifiez que le serveur Laravel est lancé.");
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchVehicules();
    }, [role]);

    const handleSeedData = () => {
        setLoading(true);
        axios.post('http://127.0.0.1:8000/api/seed-garage', {}, {
            headers: { 'X-User-Role': role, 'Accept': 'application/json' }
        })
        .then(() => fetchVehicules())
        .catch(() => {
            const sample = { 
                marque: "Toyota", 
                modele: "Land Cruiser Prado", 
                immatriculation: "KIN-2026-CGO", 
                annee: 2025,
                image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80"
            };
            axios.post('http://127.0.0.1:8000/api/vehicules', sample, {
                headers: { 'X-User-Role': role, 'Content-Type': 'application/json', 'Accept': 'application/json' }
            })
            .then(() => fetchVehicules())
            .catch(err => {
                console.error(err);
                alert("Erreur de communication backend.");
                setLoading(false);
            });
        });
    };

    const handleAddVehicule = (e) => {
        e.preventDefault();
        const payload = { marque, modele, immatriculation, annee: parseInt(annee, 10), image };

        axios.post('http://127.0.0.1:8000/api/vehicules', payload, {
            headers: { 'X-User-Role': role, 'Content-Type': 'application/json', 'Accept': 'application/json' }
        })
        .then(() => {
            setShowAddModal(false);
            setMarque(''); setModele(''); setImmatriculation(''); setAnnee(2026); setImage('');
            fetchVehicules();
        })
        .catch(err => {
            console.error(err);
            alert("Erreur lors de l'ajout. Inspectez les paramètres.");
        });
    };

    const openEditModal = (vehicule) => {
        setCurrentVehiculeId(vehicule.id);
        setMarque(vehicule.marque);
        setModele(vehicule.modele);
        setImmatriculation(vehicule.immatriculation);
        setAnnee(vehicule.annee);
        setImage(vehicule.image || '');
        setShowEditModal(true);
    };

    const handleEditVehicule = (e) => {
        e.preventDefault();
        const payload = { marque, modele, immatriculation, annee: parseInt(annee, 10), image };

        axios.put(`http://127.0.0.1:8000/api/vehicules/${currentVehiculeId}`, payload, {
            headers: { 'X-User-Role': role, 'Content-Type': 'application/json', 'Accept': 'application/json' }
        })
        .then(() => {
            setShowEditModal(false);
            setMarque(''); setModele(''); setImmatriculation(''); setAnnee(2026); setImage('');
            setCurrentVehiculeId(null);
            fetchVehicules();
        })
        .catch(err => {
            console.error(err);
            alert("Erreur lors de la modification.");
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("Voulez-vous vraiment supprimer ce véhicule ?")) {
            axios.delete(`http://127.0.0.1:8000/api/vehicules/${id}`, {
                headers: { 'X-User-Role': role, 'Accept': 'application/json' }
            })
            .then(() => fetchVehicules())
            .catch(err => {
                console.error(err);
                alert("Erreur lors de la suppression.");
            });
        }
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
        marginBottom: '14px'
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: '#fbbf24', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '16px' }} />
                <span style={{ fontSize: '15px', color: '#94a3b8' }}>Chargement du parc automobile...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)', padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
                <div style={{ maxWidth: '500px', padding: '20px 24px', borderRadius: '16px', backgroundColor: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', fontSize: '14px' }}>
                    {error}
                </div>
            </div>
        );
    }

    if (selectedVehiculeId) {
        return (
            <ReparationsList 
                vehiculeId={selectedVehiculeId} 
                vehiculeInfo={selectedVehiculeInfo} 
                role={role} 
                onBack={() => {
                    setSelectedVehiculeId(null);
                    setSelectedVehiculeInfo('');
                    fetchVehicules();
                }} 
            />
        );
    }

    /* ================= CORRECTION APPORTÉE ICI ================= */
    const mockCars = [
        { id: 1, marque: 'Mercedes-Benz', modele: 'Classe G AMG', immatriculation: 'KIN-001-G', annee: 2025, image: '/classe-g.jpg', isMock: true },
        { id: 2, marque: 'Toyota', modele: 'Land Cruiser Prado', immatriculation: 'KIN-882-AA', annee: 2024, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80', isMock: true }
    ];

    const displayList = vehicules.length > 0 ? vehicules : mockCars;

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
            
            {/* ================= HEADER AVEC LOGO PROFESSIONNEL ================= */}
            <header style={{
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                backgroundColor: 'rgba(22, 27, 46, 0.8)',
                backdropFilter: 'blur(12px)',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', height: '75px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img 
                            src="/logo-garage.jpg" 
                            alt="Logo Garage" 
                            style={{ 
                                width: '48px', 
                                height: '48px', 
                                borderRadius: '8px', 
                                objectFit: 'cover',
                                border: '1px solid rgba(255, 255, 255, 0.1)' 
                            }} 
                        />
                        <div>
                            <span style={{ fontSize: '18px', fontWeight: '700', display: 'block', letterSpacing: '-0.3px', color: '#ffffff' }}>
                                {userName || 'Wesley Marc'}
                            </span>
                            <span style={{ fontSize: '11px', color: '#f59e0b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Garage Management
                            </span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#cbd5e1', backgroundColor: 'rgba(255,255,255,0.04)', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                            Connecté : <strong style={{ color: '#fff' }}>{role === 'admin' ? 'Admin' : 'Réparateur'}</strong>
                        </div>

                        <button 
                            onClick={onLogout}
                            style={{
                                padding: '8px 16px',
                                fontSize: '13px',
                                fontWeight: '600',
                                color: '#f87171',
                                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                borderRadius: '10px',
                                cursor: 'pointer'
                            }}
                        >
                            Déconnexion
                        </button>
                    </div>
                </div>
            </header>

            {/* ================= CONTENU ================= */}
            <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '40px 20px', boxSizing: 'border-box' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>
                            Suivi du Parc Automobile
                        </h2>
                        <p style={{ margin: '6px 0 0 0', color: '#94a3b8', fontSize: '14px' }}>
                            {vehicules.length > 0 ? `Données réelles : ${vehicules.length} véhicules enregistrés` : "Statut : Mode Démo actif"}
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '14px' }}>
                        {vehicules.length === 0 && (
                            <button 
                                onClick={handleSeedData} 
                                style={{ 
                                    padding: '10px 20px', 
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    color: '#fbbf24',
                                    borderRadius: '12px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Initialiser la Démo
                            </button>
                        )}
                        
                        {role === 'admin' && (
                            <button 
                                onClick={() => setShowAddModal(true)} 
                                style={{ 
                                    padding: '11px 22px', 
                                    background: 'linear-gradient(90deg, #4f46e5 0%, #6366f1 100%)', 
                                    color: 'white', 
                                    border: 'none', 
                                    borderRadius: '12px', 
                                    cursor: 'pointer', 
                                    fontWeight: '600',
                                    fontSize: '14px'
                                }}
                            >
                                Ajouter un véhicule
                            </button>
                        )}
                    </div>
                </div>

                {/* Grille de Cartes */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
                    {displayList.map(vehicule => {
                        return (
                            <div 
                                key={vehicule.id} 
                                style={{ 
                                    borderRadius: '16px', 
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)', 
                                    backdropFilter: 'blur(16px)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)', 
                                    overflow: 'hidden', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    justifyContent: 'space-between', 
                                    boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)'
                                }}
                            >
                                <div>
                                    <div style={{ height: '190px', width: '100%', overflow: 'hidden', position: 'relative', backgroundColor: 'rgba(2, 6, 23, 0.4)' }}>
                                        {vehicule.image ? (
                                            <img src={vehicule.image} alt={vehicule.marque} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Aucune image disponible</span>
                                            </div>
                                        )}
                                        <div style={{
                                            position: 'absolute', top: '14px', right: '14px',
                                            backgroundColor: 'rgba(15, 23, 42, 0.8)',
                                            padding: '4px 12px', borderRadius: '20px',
                                            fontSize: '12px', fontWeight: '600', color: '#fbbf24',
                                            border: '1px solid rgba(251, 191, 36, 0.2)'
                                        }}>
                                            {vehicule.annee}
                                        </div>
                                    </div>
                                    
                                    <div style={{ padding: '24px' }}>
                                        <h3 style={{ margin: '0 0 14px 0', fontSize: '20px', fontWeight: '600' }}>
                                            {vehicule.marque} <span style={{ color: '#94a3b8', fontWeight: '400', fontSize: '16px' }}>{vehicule.modele}</span>
                                        </h3>
                                        
                                        <div style={{ backgroundColor: 'rgba(2, 6, 23, 0.3)', padding: '12px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.02)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                                                <span style={{ color: '#64748b' }}>Immatriculation :</span>
                                                <span style={{ color: '#cbd5e1', fontWeight: '600', fontFamily: 'monospace', fontSize: '14px' }}>{vehicule.immatriculation}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ padding: '18px 24px 24px 24px', display: 'flex', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                                    <button 
                                        onClick={() => {
                                            setSelectedVehiculeId(vehicule.id);
                                            setSelectedVehiculeInfo(`${vehicule.marque} ${vehicule.modele}`);
                                        }} 
                                        style={{ 
                                            flexGrow: 1, 
                                            padding: '11px', 
                                            backgroundColor: 'rgba(255, 255, 255, 0.05)', 
                                            border: '1px solid rgba(255, 255, 255, 0.08)',
                                            borderRadius: '12px',
                                            color: '#ffffff',
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Détails Réparations
                                    </button>
                                    
                                    {role === 'admin' && !vehicule.isMock && (
                                        <>
                                            <button onClick={() => openEditModal(vehicule)} style={{ padding: '11px 14px', backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)', color: '#f59e0b', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' }}>Modifier</button>
                                            <button onClick={() => handleDelete(vehicule.id)} style={{ padding: '11px 14px', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' }}>Supprimer</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            <footer style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                backgroundColor: '#0d111d',
                padding: '20px 0',
                marginTop: 'auto'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '13px', color: '#64748b' }}>
                    <div>
                        &copy; {new Date().getFullYear()} <strong>Garage Wesley Marc</strong>. Tous droits réservés.
                    </div>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <span>Version 1.2.0</span>
                    </div>
                </div>
            </footer>

            {/* MODAL AJOUT */}
            {showAddModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(2, 6, 23, 0.7)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px', boxSizing: 'border-box' }}>
                    <div style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', padding: '35px 30px', borderRadius: '16px', width: '100%', maxWidth: '440px' }}>
                        <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px', fontWeight: '600' }}>Ajouter un nouveau véhicule</h3>
                        <form onSubmit={handleAddVehicule}>
                            <input type="text" placeholder="Marque (ex: Toyota)" value={marque} onChange={e => setMarque(e.target.value)} required style={inputStyle} />
                            <input type="text" placeholder="Modèle (ex: Hilux)" value={modele} onChange={e => setModele(e.target.value)} required style={inputStyle} />
                            <input type="text" placeholder="Immatriculation (ex: KIN-777-BB)" value={immatriculation} onChange={e => setImmatriculation(e.target.value)} required style={inputStyle} />
                            <input type="number" placeholder="Année (ex: 2026)" value={annee} onChange={e => setAnnee(e.target.value)} required style={inputStyle} />
                            <input type="url" placeholder="URL de l'image (Optionnel)" value={image} onChange={e => setImage(e.target.value)} style={{ ...inputStyle, marginBottom: '25px' }} />
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                                <button type="button" onClick={() => setShowAddModal(false)} style={{ padding: '10px 18px', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#cbd5e1', borderRadius: '10px', cursor: 'pointer' }}>Annuler</button>
                                <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#10B981', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>Enregistrer</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL MODIFICATION */}
            {showEditModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(2, 6, 23, 0.7)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px', boxSizing: 'border-box' }}>
                    <div style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)', padding: '35px 30px', borderRadius: '16px', width: '100%', maxWidth: '440px' }}>
                        <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px', fontWeight: '600' }}>Modifier les détails</h3>
                        <form onSubmit={handleEditVehicule}>
                            <input type="text" value={marque} onChange={e => setMarque(e.target.value)} required style={inputStyle} />
                            <input type="text" value={modele} onChange={e => setModele(e.target.value)} required style={inputStyle} />
                            <input type="text" value={immatriculation} onChange={e => setImmatriculation(e.target.value)} required style={inputStyle} />
                            <input type="number" value={annee} onChange={e => setAnnee(e.target.value)} required style={inputStyle} />
                            <input type="url" placeholder="Lien URL de l'image" value={image} onChange={e => setImage(e.target.value)} style={{ ...inputStyle, marginBottom: '25px' }} />
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                                <button type="button" onClick={() => setShowEditModal(false)} style={{ padding: '10px 18px', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#cbd5e1', borderRadius: '10px', cursor: 'pointer' }}>Annuler</button>
                                <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#fbbf24', color: '#0f172a', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>Mettre à jour</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VehiculesList;