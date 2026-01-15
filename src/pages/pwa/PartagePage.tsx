import { useState } from 'react';
import { usePWA } from '../../contexts/PWAContext';
import { ShareContent } from '../../types/pwa';
import { shareContent } from '../../utils/pwa';

const PartagePage = () => {
  const { addShare } = usePWA();
  const [shareHistory, setShareHistory] = useState<ShareContent[]>([]);

  // Contenus prêts à partager
  const shareContents: ShareContent[] = [
    {
      id: '1',
      type: 'message',
      title: 'Message officiel - Vision 2026-2031',
      content: 'Ensemble, construisons un Congo fort, uni et prospère. Découvrez notre vision pour 2026-2031.',
      shareCount: 1250,
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      type: 'visuel',
      title: 'Infographie - Réalisations',
      content: 'Découvrez nos réalisations : 500+ projets, 50K+ personnes touchées.',
      imageUrl: '/Assets/DSN.jpeg',
      shareCount: 890,
      createdAt: new Date('2024-01-20')
    },
    {
      id: '3',
      type: 'video',
      title: 'Discours du candidat',
      content: 'Regardez le dernier discours du candidat sur les enjeux de la campagne.',
      videoUrl: 'https://example.com/video.mp4',
      shareCount: 2100,
      createdAt: new Date('2024-02-01')
    },
    {
      id: '4',
      type: 'message',
      title: 'Appel à mobilisation',
      content: 'Rejoignez le mouvement ! Chaque citoyen compte pour l\'avenir du Congo.',
      shareCount: 560,
      createdAt: new Date('2024-02-05')
    }
  ];

  const handleShare = async (content: ShareContent, platform: 'whatsapp' | 'facebook' | 'native') => {
    let shareData: ShareData = {
      title: content.title,
      text: content.content
    };

    if (content.imageUrl) {
      shareData.url = window.location.origin + content.imageUrl;
    } else {
      shareData.url = window.location.origin;
    }

    if (platform === 'whatsapp') {
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${content.title}\n\n${content.content}\n\n${shareData.url}`)}`;
      window.open(whatsappUrl, '_blank');
      addShare();
    } else if (platform === 'facebook') {
      const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}&quote=${encodeURIComponent(content.content)}`;
      window.open(facebookUrl, '_blank');
      addShare();
    } else if (platform === 'native') {
      const success = await shareContent(shareData);
      if (success) {
        addShare();
      }
    }

    // Ajouter à l'historique
    setShareHistory(prev => [content, ...prev]);
  };

  return (
    <div className="pwa-container">
      <div className="pwa-header">
        <h1 className="pwa-title">Partage & Mobilisation</h1>
        <p className="pwa-subtitle">Transformez-vous en ambassadeur digital</p>
      </div>

      {/* Messages officiels */}
      <section className="share-contents">
        <h3 className="section-title">Messages officiels à partager</h3>
        <div className="contents-grid">
          {shareContents.map((content) => (
            <div key={content.id} className="share-content-card">
              {content.imageUrl && (
                <div className="content-image">
                  <img src={content.imageUrl} alt={content.title} />
                </div>
              )}
              <div className="content-body">
                <div className="content-type-badge">
                  {content.type === 'message' && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                      Message
                    </>
                  )}
                  {content.type === 'visuel' && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                      </svg>
                      Visuel
                    </>
                  )}
                  {content.type === 'video' && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                        <polygon points="23 7 16 12 23 17 23 7"></polygon>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                      </svg>
                      Vidéo
                    </>
                  )}
                </div>
                <h4 className="content-title">{content.title}</h4>
                <p className="content-text">{content.content}</p>
                <div className="content-stats">
                  <span className="share-count">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                      <circle cx="18" cy="5" r="3"></circle>
                      <circle cx="6" cy="12" r="3"></circle>
                      <circle cx="18" cy="19" r="3"></circle>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                    {content.shareCount} partages
                  </span>
                </div>
                <div className="share-buttons">
                  <button
                    onClick={() => handleShare(content, 'whatsapp')}
                    className="btn btn-whatsapp"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    WhatsApp
                  </button>
                  <button
                    onClick={() => handleShare(content, 'facebook')}
                    className="btn btn-facebook"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                    Facebook
                  </button>
                  {navigator.share && (
                    <button
                      onClick={() => handleShare(content, 'native')}
                      className="btn btn-secondary"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px' }}>
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                      Partager
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Historique des partages */}
      {shareHistory.length > 0 && (
        <section className="share-history">
          <h3 className="section-title">Vos partages récents</h3>
          <div className="history-list">
            {shareHistory.map((content, index) => (
              <div key={index} className="history-item">
                <div className="history-icon">
                  {content.type === 'message' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  )}
                  {content.type === 'visuel' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                  )}
                  {content.type === 'video' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="23 7 16 12 23 17 23 7"></polygon>
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                    </svg>
                  )}
                </div>
                <div className="history-content">
                  <div className="history-title">{content.title}</div>
                  <div className="history-date">
                    {new Date(content.createdAt).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conseils de partage */}
      <section className="share-tips">
        <h3 className="section-title">Conseils pour un partage efficace</h3>
        <div className="tips-list">
          <div className="tip-card">
            <div className="tip-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <div className="tip-content">
              <h4>Choisissez le bon moment</h4>
              <p>Partagez aux heures de forte activité (matin, midi, soir)</p>
            </div>
          </div>
          <div className="tip-card">
            <div className="tip-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <div className="tip-content">
              <h4>Ajoutez un message personnel</h4>
              <p>Personnalisez vos partages avec votre propre message</p>
            </div>
          </div>
          <div className="tip-card">
            <div className="tip-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="tip-content">
              <h4>Ciblez votre audience</h4>
              <p>Partagez avec les personnes qui partagent vos valeurs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartagePage;

