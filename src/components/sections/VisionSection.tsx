import { useState, useEffect } from 'react';
import FadeIn from '../FadeIn';
import { VisionAxis } from '../../types';

const VisionSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);

  const visionAxes: VisionAxis[] = [
    {
      id: 1,
      title: "Accélération de l'Industrialisation",
      text: "Créer 100,000 nouveaux emplois industriels d'ici 2031. Développer 5 zones industrielles spécialisées.",
      goals: [
        "Objectif mesurable : +25% de la part de l'industrie dans le PIB",
        "Investissement : 2 milliards USD sur 5 ans",
        "Bénéficiaires : 50,000 jeunes formés"
      ],
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      )
    },
    {
      id: 2,
      title: "Emploi des Jeunes",
      text: "Programme national d'insertion professionnelle pour 200,000 jeunes. Formation et accompagnement vers l'emploi.",
      goals: [
        "Objectif mesurable : 200,000 emplois créés pour les 18-35 ans",
        "Formation : 50 centres de formation professionnelle",
        "Bénéficiaires : 80% de taux d'insertion"
      ],
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "Transformation Numérique",
      text: "Congo numérique : connecter 80% de la population. Administration en ligne et services digitaux.",
      goals: [
        "Objectif mesurable : 80% de couverture internet haut débit",
        "Infrastructure : 5,000 km de fibre optique",
        "Bénéficiaires : 4 millions de citoyens connectés"
      ],
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      )
    },
    {
      id: 4,
      title: "Souveraineté Économique",
      text: "Réduire la dépendance aux importations. Développer l'agriculture et l'agro-industrie locale.",
      goals: [
        "Objectif mesurable : 60% d'autosuffisance alimentaire",
        "Investissement : 1.5 milliard USD dans l'agriculture",
        "Bénéficiaires : 300,000 agriculteurs formés"
      ],
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <line x1="23" y1="12" x2="1" y2="12"></line>
        </svg>
      )
    },
    {
      id: 5,
      title: "Développement Local",
      text: "Décentralisation renforcée. Chaque département développe ses atouts spécifiques.",
      goals: [
        "Objectif mesurable : 12 départements autonomes",
        "Budget : 30% du budget national décentralisé",
        "Bénéficiaires : Tous les départements"
      ],
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setCardsPerView(3);
      } else if (width >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.ceil(visionAxes.length / cardsPerView) - 1;

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  const translateX = -(currentIndex * 100);

  return (
    <section id="vision" className="section section-alt">
      <div className="container">
        <FadeIn>
          <div className="section-header">
            <h2 className="section-title">Vision 2026-2031</h2>
            <p className="section-subtitle">Une continuité logique avec le mandat précédent</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="vision-carousel-wrapper">
            <div className="vision-carousel" id="visionCarousel">
              <div 
                className="vision-carousel-track" 
                id="visionCarouselTrack"
                style={{ transform: `translateX(${translateX}%)` }}
              >
                {visionAxes.map((axis) => (
                  <div key={axis.id} className="vision-axis-card">
                    <div className="vision-axis-icon">{axis.icon}</div>
                    <h3 className="vision-axis-title">{axis.title}</h3>
                    <p className="vision-axis-text">{axis.text}</p>
                    <ul className="vision-axis-goals">
                      {axis.goals.map((goal, idx) => (
                        <li key={idx}>{goal}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="vision-carousel-btn vision-carousel-prev" 
              onClick={prevSlide}
              disabled={currentIndex === 0}
              aria-label="Précédent"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button 
              className="vision-carousel-btn vision-carousel-next" 
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              aria-label="Suivant"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
            
            <div className="vision-carousel-indicators">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  className={`vision-carousel-indicator ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Aller à la slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default VisionSection;

