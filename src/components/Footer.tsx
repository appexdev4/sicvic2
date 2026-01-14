import { useState, useEffect, useRef } from 'react';

const Footer = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [counterValue, setCounterValue] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const targetNumber = 14300;
            const duration = 2000;
            const increment = targetNumber / (duration / 16);
            let current = 0;

            const updateCounter = () => {
              current += increment;
              if (current < targetNumber) {
                setCounterValue(Math.floor(current));
                requestAnimationFrame(updateCounter);
              } else {
                setCounterValue(targetNumber);
              }
            };

            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [hasAnimated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    const formattedNumber = cleanNumber.startsWith('0') ? cleanNumber.substring(1) : cleanNumber;
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent("Bonjour, je souhaite m'inscrire comme militant.")}`;
    
    console.log('Phone number:', formattedNumber);
    alert('Merci ! Vous allez être redirigé vers WhatsApp.');
    // window.open(whatsappUrl, '_blank');
    
    setPhoneNumber('');
  };

  return (
    <footer id="inscription" className="footer">
      <div className="footer-hero">
        <div className="footer-hero-image">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=600&fit=crop&q=80" alt="Foule avec drapeaux" />
        </div>
        <div className="footer-hero-overlay"></div>
        <div className="container">
          <div className="footer-hero-content" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <h2 className="footer-hero-title">Rejoignez le mouvement</h2>
            <p className="footer-hero-subtitle">Inscrivez-vous comme volontaire ou recevez les informations de campagne</p>
            
            <form className="whatsapp-form" id="whatsappForm" onSubmit={handleSubmit}>
              <div className="form-group-inline">
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  placeholder="Votre numéro WhatsApp"
                  required
                  pattern="[0-9+\s]+"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-large">S'INSCRIRE</button>
              </div>
            </form>
            
            <div className="militants-counter" ref={counterRef}>
              <div className="counter-number" id="counterNumber">
                {counterValue.toLocaleString('fr-FR')}
              </div>
              <div className="counter-label">militants inscrits cette semaine</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom" style={{ opacity: 1 }}>
        <div className="container">
          <div className="footer-links">
            <a href="#candidat">LE CANDIDAT</a>
            <a href="#bilan">LE BILAN</a>
            <a href="#vision">VISION 2026-2031</a>
            <a href="#actualite">ACTUALITÉS</a>
            <a href="#engagement">ENGAGEMENT</a>
          </div>
          
          <div className="footer-social">
            <h4 className="footer-title">Suivez-nous</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>
          <p className="footer-copyright">&copy; 2024 Campagne. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

