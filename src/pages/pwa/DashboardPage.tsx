import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePWA } from '../../contexts/PWAContext';
import { UserRole } from '../../types/pwa';

const DashboardPage = () => {
  const { userStatus, userProfile, notifications, localActions } = usePWA();
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    if (notifications) {
      setUnreadNotifications(notifications.filter(n => !n.read).length);
    }
  }, [notifications]);

  const getRoleLabel = (role: UserRole): string => {
    const labels: Record<UserRole, string> = {
      visiteur: 'Visiteur',
      sympathisant: 'Sympathisant',
      ambassadeur: 'Ambassadeur Digital',
      militant: 'Militant Actif'
    };
    return labels[role];
  };

  const getRoleColor = (role: UserRole): string => {
    const colors: Record<UserRole, string> = {
      visiteur: '#7F8C8D',
      sympathisant: '#009543',
      ambassadeur: '#FBDE4A',
      militant: '#DC241F'
    };
    return colors[role];
  };

  const getWelcomeMessage = (): string => {
    if (!userStatus) return 'Bienvenue !';
    
    const messages: Record<UserRole, string> = {
      visiteur: 'Bienvenue ! Rejoignez le mouvement.',
      sympathisant: 'Merci de votre soutien !',
      ambassadeur: 'Merci d\'être notre ambassadeur !',
      militant: 'Merci pour votre engagement !'
    };
    return messages[userStatus.role];
  };

  const nextAction = localActions && localActions.length > 0 
    ? localActions[0] 
    : null;

  return (
    <div className="pwa-container">
      {unreadNotifications > 0 && (
        <div className="pwa-header">
          <Link to="/pwa/notifications" className="notification-badge">
            {unreadNotifications}
          </Link>
        </div>
      )}

      {/* Message de bienvenue */}
      <section className="pwa-welcome">
        <div className="welcome-card">
          <div className="welcome-content">
            <div className="welcome-user-section">
              <div className="user-avatar">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="user-name">{userProfile?.name || 'Citoyen Congolais'}</div>
            </div>
            <div className="welcome-message-section">
              {userStatus && (
                <div className="user-status-badge" style={{ backgroundColor: getRoleColor(userStatus.role) }}>
                  <span className="status-label">{getRoleLabel(userStatus.role)}</span>
                  <span className="status-level">Niveau {userStatus.level}</span>
                </div>
              )}
              <h2 className="welcome-title">{getWelcomeMessage()}</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Résumé rapide */}
      {userStatus && (
        <section className="pwa-summary">
          <div className="summary-grid">
            <div className="summary-card">
              <div className="summary-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="20" x2="12" y2="10"></line>
                  <line x1="18" y1="20" x2="18" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
              </div>
              <div className="summary-value">{userStatus.points}</div>
              <div className="summary-label">Points</div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div className="summary-value">{userStatus.actionsCompleted}</div>
              <div className="summary-label">Actions</div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
              </div>
              <div className="summary-value">{userStatus.sharesCount}</div>
              <div className="summary-label">Partages</div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <div className="summary-value">{userStatus.badges.length}</div>
              <div className="summary-label">Badges</div>
            </div>
          </div>
        </section>
      )}

      {/* Actions disponibles */}
      <section className="pwa-actions">
        <h3 className="section-title">Actions disponibles</h3>
        <div className="actions-grid">
          <Link to="/pwa/engagement" className="action-card">
            <div className="action-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="action-title">S'engager</div>
            <div className="action-desc">Choisir ou évoluer votre rôle</div>
          </Link>
          <Link to="/pwa/actions-locales" className="action-card">
            <div className="action-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="action-title">Actions locales</div>
            <div className="action-desc">Voir les actions près de chez vous</div>
          </Link>
          <Link to="/pwa/partage" className="action-card">
            <div className="action-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
            </div>
            <div className="action-title">Partager</div>
            <div className="action-desc">Mobiliser votre entourage</div>
          </Link>
          <Link to="/actualites" className="action-card">
            <div className="action-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="action-title">Actualités</div>
            <div className="action-desc">Suivre la campagne</div>
          </Link>
        </div>
      </section>

      {/* Prochaine action locale */}
      {nextAction && (
        <section className="pwa-next-action">
          <h3 className="section-title">Prochaine action locale</h3>
          <div className="next-action-card">
            <div className="next-action-type">{nextAction.type}</div>
            <h4 className="next-action-title">{nextAction.title}</h4>
            <p className="next-action-desc">{nextAction.description}</p>
            <div className="next-action-location">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{nextAction.location.city}
              {nextAction.location.district && ` - ${nextAction.location.district}`}</span>
            </div>
            <div className="next-action-date">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>{new Date(nextAction.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
            <Link to={`/pwa/actions-locales/${nextAction.id}`} className="btn btn-primary">
              Voir les détails
            </Link>
          </div>
        </section>
      )}

      {/* Dernières actualités */}
      <section className="pwa-news">
        <h3 className="section-title">Dernières actualités</h3>
        <Link to="/actualites" className="news-preview">
          <div className="news-item">
            <div className="news-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="news-content">
              <div className="news-title">Actualités de campagne</div>
              <div className="news-desc">Suivez toute l'actualité en temps réel</div>
            </div>
            <div className="news-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
};

export default DashboardPage;
