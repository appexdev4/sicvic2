import FadeIn from '../FadeIn';

const CandidatSection = () => {
  return (
    <section id="candidat" className="section section-candidat">
      <div className="container">
        <FadeIn>
          <div className="candidat-content">
            <div className="candidat-image-wrapper">
              <div className="candidat-image">
                <img src="/Assets/DSN1.jpeg" alt="Le candidat" />
              </div>
            </div>
            
            <div className="candidat-text">
              <h2 className="candidat-name">
                <span className="candidat-name-part1">Bâtissons</span>{' '}
                <span className="candidat-name-part2">L'avenir</span>
              </h2>
              <blockquote className="candidat-quote">
                Le développement de notre nation passe par des actes concrets et mesurables. Chaque route, chaque école, chaque hôpital est une promesse tenue au peuple congolais.
              </blockquote>
              
              <div className="candidat-stats">
                <div className="candidat-stat-bubble">
                  <div className="stat-number">40+</div>
                  <div className="stat-label">Années de leadership</div>
                </div>
                <div className="candidat-stat-bubble">
                  <div className="stat-number">460+</div>
                  <div className="stat-label">Projets réalisés</div>
                </div>
                <div className="candidat-stat-bubble">
                  <div className="stat-number">5M+</div>
                  <div className="stat-label">Personnes touchées</div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default CandidatSection;

