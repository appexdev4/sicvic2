import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Détecter la section active
      const sections = document.querySelectorAll('section[id]');
      let current = '';

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
          current = section.getAttribute('id') || '';
        }
      });

      if (window.pageYOffset < 200) {
        current = 'home';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isRouteActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isSectionActive = (sectionId: string) => {
    if (location.pathname !== '/') return false;
    if (sectionId === 'home') {
      return activeSection === 'home' || activeSection === '';
    }
    return activeSection === sectionId;
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    if (location.pathname === '/') {
      // Si on est déjà sur la page d'accueil, scroller vers #home
      const homeSection = document.querySelector('#home');
      if (homeSection) {
        const offsetTop = (homeSection as HTMLElement).offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    } else {
      // Sinon, naviguer vers la page d'accueil
      navigate('/');
      // Attendre que la page soit chargée puis scroller
      setTimeout(() => {
        const homeSection = document.querySelector('#home');
        if (homeSection) {
          const offsetTop = (homeSection as HTMLElement).offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  const handleActualitesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    if (location.pathname === '/') {
      // Si on est sur la page d'accueil, scroller vers #actualite
      const actualiteSection = document.querySelector('#actualite');
      if (actualiteSection) {
        const offsetTop = (actualiteSection as HTMLElement).offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    } else {
      // Sinon, naviguer vers la page actualités
      navigate('/actualites');
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <Link to="/" onClick={closeMenu}>
              <span className="logo-name">DSN</span>
            </Link>
          </div>
          
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="navMenu">
            <li>
              <a 
                href="#home" 
                className={`nav-link ${isRouteActive('/') && isSectionActive('home') ? 'active' : ''}`} 
                onClick={handleHomeClick}
              >
                Accueil
              </a>
            </li>
            <li>
              <a href="#candidat" className={`nav-link ${isSectionActive('candidat') ? 'active' : ''}`} onClick={closeMenu}>Leader</a>
            </li>
            <li>
              <a href="#bilan" className={`nav-link ${isSectionActive('bilan') ? 'active' : ''}`} onClick={closeMenu}>Bilan</a>
            </li>
            <li>
              <a href="#vision" className={`nav-link ${isSectionActive('vision') ? 'active' : ''}`} onClick={closeMenu}>Vision</a>
            </li>
            <li>
              <a 
                href="#actualite" 
                className={`nav-link ${isRouteActive('/actualites') || isSectionActive('actualite') ? 'active' : ''}`} 
                onClick={handleActualitesClick}
              >
                Actus
              </a>
            </li>
            <li>
              <a href="#engagement" className={`nav-link ${isSectionActive('engagement') ? 'active' : ''}`} onClick={closeMenu}>Agir</a>
            </li>
          </ul>
          
          <a href="#inscription" className="nav-cta-icon" aria-label="Je soutiens" title="Je soutiens">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </a>
          
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
            id="hamburger" 
            aria-label="Menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

