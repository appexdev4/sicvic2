import FadeIn from '../FadeIn';
import InstallPWAButton from '../InstallPWAButton';

const EngagementSection = () => {
  const engagementOptions = [
    {
      id: 1,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      title: "S'inscrire comme Volontaire",
      text: "Rejoignez notre équipe de bénévoles et participez activement à la campagne sur le terrain.",
      buttonText: "Devenir Volontaire",
      link: "#inscription"
    },
    {
      id: 2,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      ),
      title: "Recevoir les Infos de Campagne",
      text: "Restez informé des dernières actualités, événements et annonces importantes.",
      buttonText: "S'abonner",
      link: "#inscription"
    },
    {
      id: 3,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
          <polyline points="16 6 12 2 8 6"></polyline>
          <line x1="12" y1="2" x2="12" y2="15"></line>
        </svg>
      ),
      title: "Partager le Programme",
      text: "Aidez-nous à diffuser notre vision et notre programme à travers vos réseaux.",
      buttonText: "Partager",
      link: "#"
    },
    {
      id: 4,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
      ),
      title: "Installer l'application citoyenne",
      text: "Recevez les informations en temps réel, participez aux actions locales et mobilisez votre entourage.",
      buttonText: "Installer",
      link: "#"
    }
  ];

  return (
    <section id="engagement" className="section section-alt">
      <div className="container">
        <FadeIn>
          <div className="section-header">
            <h2 className="section-title">Engagement Citoyen</h2>
            <p className="section-subtitle">Rejoignez le mouvement, faites partie du changement</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="engagement-content">
            <div className="engagement-options">
              {engagementOptions.map((option) => (
                <div key={option.id} className="engagement-option-card">
                  <div className="engagement-option-icon">{option.icon}</div>
                  <h3 className="engagement-option-title">{option.title}</h3>
                  <p className="engagement-option-text">{option.text}</p>
                  {option.id === 3 ? (
                    <div className="engagement-share-buttons">
                      <a href={option.link} className="btn btn-secondary share-btn">{option.buttonText}</a>
                    </div>
                  ) : option.id === 4 ? (
                    <InstallPWAButton />
                  ) : (
                    <a href={option.link} className="btn btn-primary">
                      {option.buttonText}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default EngagementSection;

