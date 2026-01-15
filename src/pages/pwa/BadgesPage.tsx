import { usePWA } from '../../contexts/PWAContext';
import { Link } from 'react-router-dom';

const BadgesPage = () => {
  const { userStatus } = usePWA();

  // Fonction pour obtenir l'icône SVG d'un badge
  const getBadgeIcon = (badgeId: string) => {
    const icons: Record<string, JSX.Element> = {
      'premier-pas': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      'sympathisant': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      'ambassadeur': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
      'militant-actif': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      ),
      'mobilisateur': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.21 7.16l-2.54 2.54a2 2 0 0 0 0 2.83l2.54 2.54a2 2 0 0 0 2.83 0l2.54-2.54a2 2 0 0 0 0-2.83l-2.54-2.54a2 2 0 0 0-2.83 0z"></path>
          <path d="M6.79 7.16l-2.54 2.54a2 2 0 0 0 0 2.83l2.54 2.54a2 2 0 0 0 2.83 0l2.54-2.54a2 2 0 0 0 0-2.83L9.62 7.16a2 2 0 0 0-2.83 0z"></path>
          <path d="M17.21 16.84l-2.54-2.54a2 2 0 0 0-2.83 0l-2.54 2.54a2 2 0 0 0 0 2.83l2.54 2.54a2 2 0 0 0 2.83 0l2.54-2.54a2 2 0 0 0 0-2.83z"></path>
        </svg>
      ),
      'super-militant': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>
      ),
      'influenceur': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      ),
      'leader': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>
      ),
      'engagement-total': (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
          <path d="M4 22h16"></path>
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
        </svg>
      )
    };
    return icons[badgeId] || (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    );
  };

  // Badges disponibles avec leurs critères
  const availableBadges = [
    {
      id: 'premier-pas',
      name: 'Premier Pas',
      description: 'Inscription à l\'application',
      color: '#3498DB',
      requirement: 'S\'inscrire à l\'application',
      earned: true
    },
    {
      id: 'sympathisant',
      name: 'Sympathisant',
      description: 'Premier partage effectué',
      color: '#009543',
      requirement: 'Partager 1 contenu',
      earned: userStatus && userStatus.sharesCount >= 1
    },
    {
      id: 'ambassadeur',
      name: 'Ambassadeur',
      description: 'Partager 10 contenus',
      color: '#FBDE4A',
      requirement: 'Partager 10 contenus',
      earned: userStatus && userStatus.sharesCount >= 10
    },
    {
      id: 'militant-actif',
      name: 'Militant Actif',
      description: 'Participer à 5 actions locales',
      color: '#DC241F',
      requirement: 'Participer à 5 actions',
      earned: userStatus && userStatus.actionsCompleted >= 5
    },
    {
      id: 'mobilisateur',
      name: 'Mobilisateur',
      description: 'Atteindre 100 points',
      color: '#E67E22',
      requirement: 'Obtenir 100 points',
      earned: userStatus && userStatus.points >= 100
    },
    {
      id: 'super-militant',
      name: 'Super Militant',
      description: 'Atteindre le niveau 5',
      color: '#9B59B6',
      requirement: 'Atteindre le niveau 5',
      earned: userStatus && userStatus.level >= 5
    },
    {
      id: 'influenceur',
      name: 'Influenceur',
      description: 'Partager 50 contenus',
      color: '#F39C12',
      requirement: 'Partager 50 contenus',
      earned: userStatus && userStatus.sharesCount >= 50
    },
    {
      id: 'leader',
      name: 'Leader',
      description: 'Atteindre 500 points',
      color: '#C0392B',
      requirement: 'Obtenir 500 points',
      earned: userStatus && userStatus.points >= 500
    },
    {
      id: 'engagement-total',
      name: 'Engagement Total',
      description: 'Compléter 20 actions',
      color: '#16A085',
      requirement: 'Compléter 20 actions',
      earned: userStatus && userStatus.actionsCompleted >= 20
    }
  ];

  const earnedBadges = availableBadges.filter(badge => badge.earned);
  const lockedBadges = availableBadges.filter(badge => !badge.earned);

  const getProgressPercentage = (badgeId: string): number => {
    if (!userStatus) return 0;

    const progressMap: Record<string, number> = {
      'premier-pas': 100,
      'sympathisant': Math.min((userStatus.sharesCount / 1) * 100, 100),
      'ambassadeur': Math.min((userStatus.sharesCount / 10) * 100, 100),
      'militant-actif': Math.min((userStatus.actionsCompleted / 5) * 100, 100),
      'mobilisateur': Math.min((userStatus.points / 100) * 100, 100),
      'super-militant': Math.min((userStatus.level / 5) * 100, 100),
      'influenceur': Math.min((userStatus.sharesCount / 50) * 100, 100),
      'leader': Math.min((userStatus.points / 500) * 100, 100),
      'engagement-total': Math.min((userStatus.actionsCompleted / 20) * 100, 100),
    };

    return progressMap[badgeId] || 0;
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
        <h1 className="pwa-page-title">Mes Badges</h1>
      </div>

      {/* Résumé */}
      <section className="badges-summary">
        <div className="badges-summary-card">
          <div className="badges-summary-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
            </svg>
          </div>
          <div className="badges-summary-text">
            <div className="badges-summary-count">{earnedBadges.length}/{availableBadges.length}</div>
            <div className="badges-summary-label">Badges débloqués</div>
          </div>
          <div className="badges-summary-progress">
            <div className="progress-bar">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${(earnedBadges.length / availableBadges.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Badges obtenus */}
      {earnedBadges.length > 0 && (
        <section className="badges-section">
          <h2 className="section-title">Badges obtenus</h2>
          <div className="badges-grid">
            {earnedBadges.map((badge) => (
              <div key={badge.id} className="badge-card badge-earned">
                <div className="badge-icon-wrapper" style={{ backgroundColor: badge.color }}>
                  <div className="badge-icon-svg">
                    {getBadgeIcon(badge.id)}
                  </div>
                </div>
                <div className="badge-content">
                  <h3 className="badge-name">{badge.name}</h3>
                  <p className="badge-description">{badge.description}</p>
                  <div className="badge-earned-mark">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Débloqué</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Badges à débloquer */}
      {lockedBadges.length > 0 && (
        <section className="badges-section">
          <h2 className="section-title">Badges à débloquer</h2>
          <div className="badges-grid">
            {lockedBadges.map((badge) => {
              const progress = getProgressPercentage(badge.id);
              return (
                <div key={badge.id} className="badge-card badge-locked">
                  <div className="badge-icon-wrapper badge-icon-locked">
                    <div className="badge-icon-svg badge-icon-grayscale">
                      {getBadgeIcon(badge.id)}
                    </div>
                    <div className="badge-lock-overlay">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="badge-content">
                    <h3 className="badge-name">{badge.name}</h3>
                    <p className="badge-description">{badge.description}</p>
                    <div className="badge-requirement">
                      <div className="badge-requirement-text">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>{badge.requirement}</span>
                      </div>
                      <div className="badge-progress">
                        <div className="progress-bar progress-bar-small">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <span className="progress-percentage">{Math.round(progress)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Actions suggérées */}
      <section className="badges-actions">
        <h3 className="section-title">Continuez à progresser</h3>
        <div className="suggestion-cards">
          <Link to="/pwa/partage" className="suggestion-card">
            <div className="suggestion-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
            </div>
            <div className="suggestion-text">
              <div className="suggestion-title">Partager du contenu</div>
              <div className="suggestion-desc">Débloquez des badges de partage</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
          <Link to="/pwa/actions-locales" className="suggestion-card">
            <div className="suggestion-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="suggestion-text">
              <div className="suggestion-title">Participer aux actions</div>
              <div className="suggestion-desc">Gagnez des points d'engagement</div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BadgesPage;

