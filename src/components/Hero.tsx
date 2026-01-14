import { useEffect, useState } from 'react';

const Hero = () => {
  const [typingText, setTypingText] = useState('FORT');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const texts = ['FORT', 'UNIS', 'PROSPÈRE'];
    let currentIndex = 0;
    const changeInterval = 3000;
    let intervalId: NodeJS.Timeout;

    const changeText = () => {
      setIsAnimating(true);
      
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % texts.length;
        setTypingText(texts[currentIndex]);
        setIsAnimating(false);
      }, 300);
    };

    const timeout = setTimeout(() => {
      changeText();
      intervalId = setInterval(changeText, changeInterval);
    }, 2000);

    return () => {
      clearTimeout(timeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-image">
        <img src="/Assets/DSN.jpeg" alt="Président en action" />
      </div>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content" style={{ opacity: 1, transform: 'translateY(0)' }}>
          <h1 className="hero-title">
            POUR UN CONGO{' '}
            <span className="typing-wrapper">
              <span 
                id="typing-text" 
                className={`typing-text ${isAnimating ? 'slide-out-up' : 'slide-in-bottom'}`}
              >
                {typingText}
              </span>
            </span>
          </h1>
          <p className="hero-subtitle">Poursuivre le développement, ensemble.</p>
          <div className="hero-actions">
            <a href="#candidat" className="btn btn-primary btn-large">LE CANDIDAT</a>
            <a href="#bilan" className="btn btn-secondary btn-large">LE BILAN</a>
            <a href="#engagement" className="btn btn-cta btn-large">S'ENGAGER</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

