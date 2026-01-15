import { useState, useEffect } from 'react';
import { usePWA } from '../../contexts/PWAContext';
import { LocalAction } from '../../types/pwa';
import { getGeolocation } from '../../utils/pwa';

const ActionsLocalesPage = () => {
  const { localActions, setLocalActions, userProfile, completeAction } = usePWA();
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);

  // Actions locales de démonstration
  const mockActions: LocalAction[] = [
    {
      id: '1',
      title: 'Réunion de mobilisation - Brazzaville',
      description: 'Réunion d\'information et de mobilisation pour les citoyens de Brazzaville',
      type: 'reunion',
      location: {
        city: 'Brazzaville',
        district: 'Centre-ville',
        address: 'Salle des fêtes, Avenue de la République',
        coordinates: { lat: -4.2634, lng: 15.2429 }
      },
      date: new Date('2024-02-15T18:00:00'),
      contact: {
        name: 'Jean Mboumba',
        phone: '+242 06 123 4567',
        email: 'jean.mboumba@campagne.cg'
      },
      participants: 45
    },
    {
      id: '2',
      title: 'Sensibilisation - Pointe-Noire',
      description: 'Action de sensibilisation dans les quartiers de Pointe-Noire',
      type: 'sensibilisation',
      location: {
        city: 'Pointe-Noire',
        district: 'Loandjili',
        coordinates: { lat: -4.7761, lng: 11.8635 }
      },
      date: new Date('2024-02-18T14:00:00'),
      contact: {
        name: 'Marie Nzouzi',
        phone: '+242 05 987 6543'
      },
      participants: 30
    },
    {
      id: '3',
      title: 'Événement - Dolisie',
      description: 'Grand événement de campagne avec le candidat',
      type: 'evenement',
      location: {
        city: 'Dolisie',
        address: 'Stade municipal',
        coordinates: { lat: -4.1994, lng: 12.6739 }
      },
      date: new Date('2024-02-20T16:00:00'),
      participants: 200
    }
  ];

  useEffect(() => {
    if (localActions.length === 0) {
      setLocalActions(mockActions);
    }
    
    // Détecter la ville de l'utilisateur
    if (userProfile?.location?.city) {
      setSelectedCity(userProfile.location.city);
    }
  }, []);

  const handleGetLocation = async () => {
    setLoading(true);
    try {
      const position = await getGeolocation();
      setUserLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      });
      
      // Trouver la ville la plus proche (simulation)
      // En production, utiliser une API de géocodage inverse
      setSelectedCity('Brazzaville');
    } catch (error) {
      console.error('Erreur de géolocalisation:', error);
      alert('Impossible d\'obtenir votre position. Veuillez sélectionner votre ville manuellement.');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinAction = (actionId: string) => {
    completeAction();
    alert('Merci ! Vous êtes inscrit à cette action. Vous recevrez un rappel.');
  };

  const filteredActions = selectedCity
    ? localActions.filter(action => action.location.city === selectedCity)
    : localActions;

  const cities = Array.from(new Set(localActions.map(action => action.location.city)));

  const getActionTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      reunion: 'Réunion',
      sensibilisation: 'Sensibilisation',
      evenement: 'Événement',
      autre: 'Autre'
    };
    return labels[type] || type;
  };

  return (
    <div className="pwa-container">
      <div className="pwa-header">
        <h1 className="pwa-title">Actions Locales</h1>
        <p className="pwa-subtitle">Connectez-vous aux actions terrain</p>
      </div>

      {/* Sélection de zone */}
      <section className="location-selector">
        <div className="location-card">
          <h3>Votre zone</h3>
          <div className="location-actions">
            <button
              onClick={handleGetLocation}
              className="btn btn-secondary"
              disabled={loading}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px', display: 'inline-block', verticalAlign: 'middle' }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              {loading ? 'Détection...' : 'Détecter ma position'}
            </button>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="city-select"
            >
              <option value="">Toutes les villes</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
          {userLocation && (
            <p className="location-info">
              Position détectée: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
            </p>
          )}
        </div>
      </section>

      {/* Liste des actions */}
      <section className="actions-list">
        <h3 className="section-title">
          {selectedCity ? `Actions à ${selectedCity}` : 'Toutes les actions'}
        </h3>
        
        {filteredActions.length === 0 ? (
          <div className="no-actions">
            <p>Aucune action prévue dans cette zone pour le moment.</p>
            <p>Revenez bientôt pour découvrir de nouvelles actions !</p>
          </div>
        ) : (
          <div className="actions-grid">
            {filteredActions.map((action) => (
              <div key={action.id} className="action-card">
                <div className="action-header">
                  <div className="action-type-badge">{getActionTypeLabel(action.type)}</div>
                  {action.participants && (
                    <div className="action-participants">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                      {action.participants} participants
                    </div>
                  )}
                </div>
                <h4 className="action-title">{action.title}</h4>
                <p className="action-description">{action.description}</p>
                
                <div className="action-details">
                  <div className="action-location">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>{action.location.city}
                    {action.location.district && ` - ${action.location.district}`}</span>
                    {action.location.address && (
                      <div className="action-address">{action.location.address}</div>
                    )}
                  </div>
                  <div className="action-date">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>{new Date(action.date).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</span>
                  </div>
                </div>

                {action.contact && (
                  <div className="action-contact">
                    <div className="contact-name">Contact: {action.contact.name}</div>
                    {action.contact.phone && (
                      <a href={`tel:${action.contact.phone}`} className="contact-phone">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        {action.contact.phone}
                      </a>
                    )}
                    {action.contact.email && (
                      <a href={`mailto:${action.contact.email}`} className="contact-email">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                        {action.contact.email}
                      </a>
                    )}
                  </div>
                )}

                <button
                  onClick={() => handleJoinAction(action.id)}
                  className="btn btn-primary"
                >
                  Rejoindre cette action
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ActionsLocalesPage;

