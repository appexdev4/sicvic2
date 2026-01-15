import { useState } from 'react';
import { usePWA } from '../../contexts/PWAContext';
import { UserRole } from '../../types/pwa';

const EngagementPage = () => {
  const { userStatus, updateRole, addBadge, addPoints, completeAction, addShare } = usePWA();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const roles: Array<{ role: UserRole; title: string; description: string; icon: JSX.Element; actions: string[] }> = [
    {
      role: 'visiteur',
      title: 'Visiteur',
      description: 'Découvrez la campagne et informez-vous',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      ),
      actions: ['Consulter les actualités', 'Découvrir le programme']
    },
    {
      role: 'sympathisant',
      title: 'Sympathisant',
      description: 'Soutenez la campagne et partagez les informations',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 9V5a3 3 0 0 0-6 0v4"></path>
          <rect x="2" y="9" width="20" height="12" rx="2" ry="2"></rect>
          <circle cx="12" cy="15" r="1"></circle>
        </svg>
      ),
      actions: ['Partager des messages', 'S\'informer régulièrement']
    },
    {
      role: 'ambassadeur',
      title: 'Ambassadeur Digital',
      description: 'Relayez les messages et mobilisez votre réseau',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
      actions: ['Relayer des messages', 'Partager sur les réseaux', 'Mobiliser son entourage']
    },
    {
      role: 'militant',
      title: 'Militant Actif',
      description: 'Agissez sur le terrain et participez aux actions locales',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polygon points="12 6 16 14 8 14"></polygon>
        </svg>
      ),
      actions: ['Participer aux actions locales', 'Devenir volontaire', 'Mobiliser sur le terrain']
    }
  ];

  const handleRoleSelection = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleConfirmRole = () => {
    if (selectedRole && userStatus) {
      updateRole(selectedRole);
      
      // Ajouter des badges selon le rôle
      if (selectedRole === 'sympathisant') {
        addBadge({
          id: 'badge-sympathisant',
          name: 'Sympathisant',
          description: 'Vous soutenez la campagne',
          icon: '👍'
        });
        addPoints(50);
      } else if (selectedRole === 'ambassadeur') {
        addBadge({
          id: 'badge-ambassadeur',
          name: 'Ambassadeur Digital',
          description: 'Vous relayez les messages',
          icon: '★'
        });
        addPoints(100);
      } else if (selectedRole === 'militant') {
        addBadge({
          id: 'badge-militant',
          name: 'Militant Actif',
          description: 'Vous agissez sur le terrain',
          icon: '★'
        });
        addPoints(200);
      }
    }
  };

  const handleQuickAction = (action: string) => {
    if (action.includes('Partager')) {
      addShare();
    } else if (action.includes('Participer')) {
      completeAction();
    }
  };

  return (
    <div className="pwa-container">
      <div className="pwa-header">
        <h1 className="pwa-title">Engagement Citoyen</h1>
        <p className="pwa-subtitle">Choisissez votre rôle dans la campagne</p>
      </div>

      {/* Statut actuel */}
      {userStatus && (
        <section className="current-status">
          <div className="status-card">
            <div className="status-icon">{roles.find(r => r.role === userStatus.role)?.icon}</div>
            <div className="status-info">
              <h3>Votre rôle actuel</h3>
              <p className="status-role">{roles.find(r => r.role === userStatus.role)?.title}</p>
              <p className="status-desc">{roles.find(r => r.role === userStatus.role)?.description}</p>
            </div>
          </div>
        </section>
      )}

      {/* Choix de rôle */}
      <section className="role-selection">
        <h3 className="section-title">Choisir ou évoluer votre rôle</h3>
        <div className="roles-grid">
          {roles.map((roleInfo) => (
            <div
              key={roleInfo.role}
              className={`role-card ${selectedRole === roleInfo.role ? 'selected' : ''} ${userStatus?.role === roleInfo.role ? 'current' : ''}`}
              onClick={() => handleRoleSelection(roleInfo.role)}
            >
              <div className="role-icon">{roleInfo.icon}</div>
              <h4 className="role-title">{roleInfo.title}</h4>
              <p className="role-description">{roleInfo.description}</p>
              <div className="role-actions">
                <p className="actions-label">Actions possibles :</p>
                <ul className="actions-list">
                  {roleInfo.actions.map((action, index) => (
                    <li key={index}>{action}</li>
                  ))}
                </ul>
              </div>
              {userStatus?.role === roleInfo.role && (
                <div className="current-badge">Rôle actuel</div>
              )}
            </div>
          ))}
        </div>

        {selectedRole && selectedRole !== userStatus?.role && (
          <div className="confirm-selection">
            <button onClick={handleConfirmRole} className="btn btn-primary btn-large">
              Confirmer le choix
            </button>
          </div>
        )}
      </section>

      {/* Actions rapides selon le rôle */}
      {userStatus && (
        <section className="quick-actions">
          <h3 className="section-title">Actions rapides</h3>
          <div className="quick-actions-grid">
            {roles.find(r => r.role === userStatus.role)?.actions.map((action, index) => (
              <button
                key={index}
                className="quick-action-btn"
                onClick={() => handleQuickAction(action)}
              >
                <span className="action-text">{action}</span>
                <span className="action-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Badges obtenus */}
      {userStatus && userStatus.badges.length > 0 && (
        <section className="badges-section">
          <h3 className="section-title">Vos badges</h3>
          <div className="badges-grid">
            {userStatus.badges.map((badge) => (
              <div key={badge.id} className="badge-card">
                <div className="badge-icon">{badge.icon}</div>
                <div className="badge-name">{badge.name}</div>
                <div className="badge-desc">{badge.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default EngagementPage;
