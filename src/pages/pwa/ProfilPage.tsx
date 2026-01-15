import { useState } from 'react';
import { usePWA } from '../../contexts/PWAContext';
import { Link } from 'react-router-dom';

const ProfilPage = () => {
  const { userProfile, userStatus } = usePWA();
  const [isEditing, setIsEditing] = useState(false);

  const getRoleLabel = (role: string): string => {
    const labels: Record<string, string> = {
      visiteur: 'Visiteur',
      sympathisant: 'Sympathisant',
      ambassadeur: 'Ambassadeur Digital',
      militant: 'Militant Actif'
    };
    return labels[role] || role;
  };

  const getRoleColor = (role: string): string => {
    const colors: Record<string, string> = {
      visiteur: '#7F8C8D',
      sympathisant: '#009543',
      ambassadeur: '#FBDE4A',
      militant: '#DC241F'
    };
    return colors[role] || '#7F8C8D';
  };

  return (
    <div className="pwa-container">
      {/* En-tête */}
      <div className="pwa-page-header">
        <Link to="/pwa/dashboard" className="pwa-back-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Retour</span>
        </Link>
        <h1 className="pwa-page-title">Mon Profil</h1>
      </div>

      {/* Carte de profil */}
      <section className="profile-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <button className="profile-avatar-edit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
          </button>
        </div>

        <div className="profile-info">
          <h2 className="profile-name">{userProfile?.name || 'Citoyen Congolais'}</h2>
          {userProfile?.email && (
            <p className="profile-email">{userProfile.email}</p>
          )}
          {userStatus && (
            <div className="profile-status-badge" style={{ backgroundColor: getRoleColor(userStatus.role) }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
              </svg>
              <span>{getRoleLabel(userStatus.role)}</span>
              <span className="profile-level">Niv. {userStatus.level}</span>
            </div>
          )}
        </div>
      </section>

      {/* Statistiques */}
      {userStatus && (
        <section className="profile-stats">
          <h3 className="section-title">Mes Statistiques</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="20" x2="12" y2="10"></line>
                  <line x1="18" y1="20" x2="18" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
              </div>
              <div className="stat-value">{userStatus.points}</div>
              <div className="stat-label">Points d'engagement</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div className="stat-value">{userStatus.actionsCompleted}</div>
              <div className="stat-label">Actions réalisées</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
              </div>
              <div className="stat-value">{userStatus.sharesCount}</div>
              <div className="stat-label">Partages effectués</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
                </svg>
              </div>
              <div className="stat-value">{userStatus.badges.length}</div>
              <div className="stat-label">Badges obtenus</div>
            </div>
          </div>
        </section>
      )}

      {/* Informations personnelles */}
      <section className="profile-details">
        <div className="section-header">
          <h3 className="section-title">Informations personnelles</h3>
          <button 
            className="btn-edit"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Enregistrer</span>
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                <span>Modifier</span>
              </>
            )}
          </button>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Nom complet</label>
            <input 
              type="text" 
              id="name" 
              defaultValue={userProfile?.name || ''} 
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              defaultValue={userProfile?.email || ''} 
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Téléphone</label>
            <input 
              type="tel" 
              id="phone" 
              defaultValue={userProfile?.phone || ''} 
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="location">Ville / Département</label>
            <input 
              type="text" 
              id="location" 
              defaultValue={userProfile?.location ? `${userProfile.location.city}${userProfile.location.district ? ` - ${userProfile.location.district}` : ''}` : ''} 
              disabled={!isEditing}
              className="form-input"
            />
          </div>
        </div>
      </section>

      {/* Actions rapides */}
      <section className="profile-actions">
        <h3 className="section-title">Actions</h3>
        <div className="action-list">
          <Link to="/pwa/badges" className="action-list-item">
            <div className="action-list-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
              </svg>
            </div>
            <div className="action-list-text">
              <div className="action-list-title">Mes Badges</div>
              <div className="action-list-desc">Voir tous vos badges obtenus</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
          <Link to="/pwa/engagement" className="action-list-item">
            <div className="action-list-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="action-list-text">
              <div className="action-list-title">Changer mon rôle</div>
              <div className="action-list-desc">Évoluer dans l'engagement</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
          <button className="action-list-item action-list-danger">
            <div className="action-list-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </div>
            <div className="action-list-text">
              <div className="action-list-title">Se déconnecter</div>
              <div className="action-list-desc">Quitter votre session</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProfilPage;

