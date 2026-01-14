import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Realisation } from '../types';

const InteractiveMap = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedRealisation, setSelectedRealisation] = useState<Realisation | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const realisationsData: Realisation[] = [
    {
      id: 1,
      title: 'Route Nationale N°2 - Brazzaville',
      description: 'Réhabilitation complète de 45 km de route bitumée reliant Brazzaville aux départements. Réduction du temps de trajet de 2h30 à 1h15.',
      location: 'Brazzaville, Département de Brazzaville',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop&q=80',
      lat: -4.2634,
      lng: 15.2772
    },
    {
      id: 2,
      title: 'Port de Pointe-Noire Modernisé',
      description: "Amélioration des infrastructures portuaires avec nouveaux quais et équipements de manutention. Capacité doublée pour l'exportation.",
      location: 'Pointe-Noire, Département du Kouilou',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&q=80',
      lat: -4.7791,
      lng: 11.8636
    },
    {
      id: 3,
      title: 'Hôpital Central de Dolisie',
      description: "Modernisation complète de l'hôpital avec nouveaux équipements médicaux. Capacité d'accueil augmentée de 150 à 400 lits.",
      location: 'Dolisie, Département du Niari',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop&q=80',
      lat: -4.1994,
      lng: 12.6744
    },
    {
      id: 4,
      title: 'Complexe Scolaire Moderne de Nkayi',
      description: 'Construction de 10 salles de classe équipées, bibliothèque et terrain de sport. Accueil de 500 élèves supplémentaires.',
      location: 'Nkayi, Département de la Bouenza',
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop&q=80',
      lat: -4.1833,
      lng: 13.2833
    },
    {
      id: 5,
      title: "Marché Central d'Ouesso",
      description: "Rénovation complète du marché avec 150 stands modernes, système d'éclairage solaire et sanitaires. 400 commerçants bénéficiaires.",
      location: 'Ouesso, Département de la Sangha',
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=300&fit=crop&q=80',
      lat: 1.6167,
      lng: 16.0500
    }
  ];

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = svgRef.current;
    const svgWidth = 1000;
    const svgHeight = 800;
    
    svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
    svg.innerHTML = '';

    const congoGeoJSON = {
      type: "FeatureCollection" as const,
      features: [{
        type: "Feature" as const,
        properties: {
          name: "Republic of the Congo",
          name_fr: "République du Congo"
        },
        geometry: {
          type: "Polygon" as const,
          coordinates: [[
            [18.45306521980993, 3.504385891123349],
            [18.393792351971143, 2.90044342692822],
            [18.094275750407434, 2.365721543788055],
            [17.898835483479587, 1.741831976728278],
            [17.774191928791566, 0.855658677571085],
            [17.826540154703252, 0.288923244626105],
            [17.66355268725468, -0.058083998213817],
            [17.638644646889986, -0.424831638189247],
            [17.523716261472856, -0.743830254726987],
            [16.865306837642123, -1.225816338713287],
            [16.407091912510054, -1.740927015798682],
            [15.972803175529151, -2.712392266453612],
            [16.0062895036543, -3.535132744972529],
            [15.753540073314753, -3.855164890156097],
            [15.170991652088444, -4.343507175314301],
            [14.582603794013181, -4.97023894615014],
            [14.209034864975223, -4.793092136253598],
            [14.144956088933299, -4.510008640158716],
            [13.600234816144678, -4.50013844159097],
            [13.258240187237048, -4.882957452009165],
            [12.995517205465177, -4.781103203961884],
            [12.620759718484493, -4.438023369976136],
            [12.318607618873926, -4.606230157086188],
            [11.91496300624209, -5.037986748884791],
            [11.093772820691925, -3.978826592630547],
            [11.855121697648116, -3.426870619321051],
            [11.478038771214303, -2.765618991714241],
            [11.820963575903193, -2.514161472181982],
            [12.495702752338161, -2.391688327650243],
            [12.575284458067642, -1.948511244315135],
            [13.109618767965628, -2.428740329603514],
            [13.99240726080771, -2.4708049454891],
            [14.299210239324566, -1.998275648612214],
            [14.425455763413595, -1.333406670744971],
            [14.316418491277744, -0.552627455247048],
            [13.843320753645656, 0.038757635901149],
            [14.276265903386957, 1.196929836426619],
            [14.026668735417218, 1.395677395021153],
            [13.282631463278818, 1.31418366129688],
            [13.003113641012078, 1.83089630778332],
            [13.075822381246752, 2.267097072759015],
            [14.33781253424658, 2.227874660649491],
            [15.146341993885244, 1.964014797367184],
            [15.940918816805066, 1.727672634280296],
            [16.012852410555354, 2.267639675298085],
            [16.537058139724138, 3.198254706226279],
            [17.133042433346304, 3.728196519379452],
            [17.809900343505262, 3.56019643799857],
            [18.45306521980993, 3.504385891123349]
          ]]
        }
      }]
    };

    const projection = d3.geoMercator()
      .center([15.0, -1.0])
      .scale(5000)
      .translate([svgWidth / 2, svgHeight / 2 + 40]);

    const geoPath = d3.geoPath().projection(projection);

    const mapGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    mapGroup.setAttribute('class', 'map-group');

    congoGeoJSON.features.forEach((feature) => {
      const pathData = geoPath(feature as any);
      if (pathData && pathData.length > 10) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('class', 'congo-border');
        path.setAttribute('fill', '#27AE60');
        path.setAttribute('fill-opacity', '0.3');
        path.setAttribute('stroke', '#1e8449');
        path.setAttribute('stroke-width', '3');
        mapGroup.appendChild(path);
      }
    });

    svg.appendChild(mapGroup);

    realisationsData.forEach(realisation => {
      const point = projection([realisation.lng, realisation.lat]);
      if (point && !isNaN(point[0]) && !isNaN(point[1])) {
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('cx', point[0].toString());
        marker.setAttribute('cy', point[1].toString());
        marker.setAttribute('r', '8');
        marker.setAttribute('class', 'map-marker');
        marker.setAttribute('data-realisation', realisation.id.toString());
        marker.setAttribute('title', realisation.title);
        marker.setAttribute('role', 'button');
        
        marker.addEventListener('click', () => {
          setSelectedRealisation(realisation);
        });

        marker.addEventListener('mouseenter', () => {
          marker.setAttribute('r', '12');
        });

        marker.addEventListener('mouseleave', () => {
          if (selectedRealisation?.id !== realisation.id) {
            marker.setAttribute('r', '8');
          }
        });

        svg.appendChild(marker);
      }
    });
  }, []);

  const closePopup = () => {
    setSelectedRealisation(null);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        if (!target.closest('.map-marker') && !target.closest('.svg-map-wrapper')) {
          closePopup();
        }
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="svg-map-wrapper">
      <svg id="congoMap" ref={svgRef} className="svg-map" viewBox="0 0 1000 800" xmlns="http://www.w3.org/2000/svg"></svg>
      
      {selectedRealisation && (
        <div className="map-popup active" ref={popupRef} id="mapPopup">
          <button className="map-popup-close" onClick={closePopup} aria-label="Fermer">×</button>
          <div className="map-popup-content">
            <div className="map-popup-image">
              <img src={selectedRealisation.image} alt={selectedRealisation.title} />
            </div>
            <div className="map-popup-text">
              <h4 className="map-popup-title">
                <svg className="map-popup-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <span>{selectedRealisation.title}</span>
              </h4>
              <p className="map-popup-description">
                <svg className="map-popup-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <span>{selectedRealisation.description}</span>
              </p>
              <div className="map-popup-location">
                <svg className="map-popup-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>{selectedRealisation.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;

