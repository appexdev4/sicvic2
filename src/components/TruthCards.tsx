import { useState } from 'react';
import FadeIn from './FadeIn';
import { TruthCard } from '../types';

const TruthCards = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const truthCards: TruthCard[] = [
    {
      id: 1,
      title: "Le Président a augmenté les salaires de 50%",
      text: "Cette information circule sur les réseaux sociaux. Vérifiez en retournant la carte.",
      isTrue: true,
      source: "Voir la source officielle →",
      backText: "Le décret présidentiel n°2024-001 du 15 janvier 2024 a effectivement augmenté les salaires des fonctionnaires de 50%. Cette mesure a été publiée au Journal Officiel."
    },
    {
      id: 2,
      title: "Le gouvernement a supprimé les subventions alimentaires",
      text: "Cette rumeur se propage rapidement. Vérifiez en retournant la carte.",
      isTrue: false,
      source: "Voir les documents officiels →",
      backText: "Les subventions alimentaires sont maintenues et même renforcées. Le budget 2024 prévoit une augmentation de 20% des allocations pour les familles nécessiteuses."
    },
    {
      id: 3,
      title: "Nouvelle route Brazzaville-Pointe-Noire inaugurée",
      text: "Cette annonce fait le buzz. Vérifiez en retournant la carte.",
      isTrue: true,
      source: "Voir le reportage officiel →",
      backText: "La route nationale N°1 a été inaugurée le 20 février 2024. Les travaux de réhabilitation de 550 km ont été réalisés en 18 mois, améliorant significativement la connectivité entre les deux villes."
    }
  ];

  const toggleCard = (id: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <FadeIn>
      <div className="fakenews-module" style={{ marginTop: 'var(--spacing-xxl)' }}>
        <div className="section-header">
          <h2 className="section-title">Vérification d'Informations</h2>
          <p className="section-subtitle">Cliquez sur les cartes pour découvrir la vérité</p>
        </div>
        
        <div className="truth-cards-container">
          {truthCards.map((card) => (
            <div
              key={card.id}
              className={`truth-card ${flippedCards.has(card.id) ? 'flipped' : ''}`}
              onClick={() => toggleCard(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(card.id);
                }
              }}
              aria-label={`Cliquez pour voir la vérité sur cette information`}
            >
              <div className="truth-card-inner">
                <div className="truth-card-face">
                  <div className="truth-card-header">
                    <span className="truth-badge">Information</span>
                  </div>
                  <div className="truth-card-content">
                    <h3 className="truth-card-title">{card.title}</h3>
                    <p className="truth-card-text">{card.text}</p>
                  </div>
                  <div className="truth-card-action">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
                      <path d="M12 19V5M5 12l7-7 7 7"/>
                    </svg>
                    Cliquez pour retourner
                  </div>
                </div>
                <div className="truth-card-face truth-card-back">
                  <div className="truth-card-header">
                    <span className={`truth-badge ${card.isTrue ? 'truth-badge-true' : 'truth-badge-false'}`}>
                      {card.isTrue ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                          VÉRIFIÉ
                        </>
                      ) : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                          FAUX
                        </>
                      )}
                    </span>
                  </div>
                  <div className="truth-card-content">
                    <h3 className="truth-card-title">Information {card.isTrue ? 'Vraie' : 'Fausse'}</h3>
                    <p className="truth-card-text">{card.backText}</p>
                    {card.source && (
                      <a href="#" className="truth-link">{card.source}</a>
                    )}
                  </div>
                  <div className="truth-card-action">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
                      <path d="M12 19V5M5 12l7-7 7 7"/>
                    </svg>
                    Cliquez pour retourner
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FadeIn>
  );
};

export default TruthCards;

