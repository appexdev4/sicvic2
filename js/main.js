// ============================================
// NAVIGATION
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// BEFORE/AFTER SLIDER
// ============================================

const sliderControl = document.getElementById('sliderControl');
const afterImage = document.querySelector('.after-image');
const beforeAfterWrapper = document.querySelector('.before-after-wrapper');

if (sliderControl && afterImage && beforeAfterWrapper) {
    // Update slider position on input
    sliderControl.addEventListener('input', (e) => {
        const value = e.target.value;
        updateSliderPosition(value);
    });

    // Update slider position
    function updateSliderPosition(value) {
        afterImage.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
        
        // Update visual indicator position using CSS custom property
        beforeAfterWrapper.style.setProperty('--slider-position', `${value}%`);
    }

    // Mouse drag support
    let isDragging = false;
    
    sliderControl.addEventListener('mousedown', () => {
        isDragging = true;
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const rect = beforeAfterWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        const clampedPercentage = Math.max(0, Math.min(100, percentage));
        
        sliderControl.value = clampedPercentage;
        updateSliderPosition(clampedPercentage);
    });

    // Touch support for mobile
    sliderControl.addEventListener('touchstart', (e) => {
        e.preventDefault();
        isDragging = true;
    }, { passive: false });
    
    document.addEventListener('touchend', () => {
        isDragging = false;
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const touch = e.touches[0];
        const rect = beforeAfterWrapper.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        const clampedPercentage = Math.max(0, Math.min(100, percentage));
        
        sliderControl.value = clampedPercentage;
        updateSliderPosition(clampedPercentage);
    }, { passive: false });

    // Initialize position
    updateSliderPosition(50);
}

// ============================================
// FADE-IN ANIMATIONS ON SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for sticky navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// BOTTOM NAVIGATION ACTIVE STATE
// ============================================

const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
const sections = document.querySelectorAll('section[id]');

function updateActiveNavItem() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    // Special handling for home section
    if (window.pageYOffset < 200) {
        current = 'home';
    }
    
    // Update bottom navigation items
    bottomNavItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        if (href === `#${current}` || (current === '' && href === '#home')) {
            item.classList.add('active');
        }
    });
    
    // Update header navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (current === 'home' && href === '#home')) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavItem);
updateActiveNavItem(); // Initial call

// ============================================
// CHATBOT
// ============================================

const chatbotButton = document.getElementById('chatbotButton');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotBadge = document.getElementById('chatbotBadge');
const quickReplyButtons = document.querySelectorAll('.quick-reply-btn');

// Réponses automatiques du chatbot
const chatbotResponses = {
    'bonjour': 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?',
    'salut': 'Salut ! Je suis là pour répondre à vos questions.',
    'réalisations': 'Nous avons réalisé plus de 500 projets à travers le pays ! Explorez la section "Le Bilan" pour voir tous les détails.',
    'bilan': 'Notre bilan est impressionnant : 500+ réalisations, 50K+ personnes touchées. Explorez la section "Le Bilan" pour plus de détails sur l\'économie, les infrastructures, l\'éducation, la santé, la sécurité et la diplomatie.',
    'carte': 'Découvrez nos réalisations sur la carte interactive. Cliquez sur les marqueurs pour voir les projets réalisés à travers tout le Congo.',
    'vision': 'Notre vision 2026-2031 comprend 5 grands axes : industrialisation, emploi des jeunes, transformation numérique, souveraineté économique et développement local. L\'unité nationale est également intégrée dans cette vision. Consultez la section "Vision 2026-2031" pour les détails.',
    'candidat': 'Découvrez l\'expérience, le leadership et la stature internationale de notre candidat dans la section "Le Candidat".',
    'peuple': 'L\'unité nationale est notre force. La section "Le Peuple & l\'Unité Nationale" présente notre vision d\'un Congo uni dans sa diversité.',
    'actualités': 'Suivez la campagne en direct dans la section "Actualités & Terrain". Déplacements, discours et rencontres sont mis à jour régulièrement.',
    'engagement': 'Rejoignez le mouvement ! Inscrivez-vous comme volontaire, recevez les infos de campagne, partagez le programme ou téléchargez les documents officiels dans la section "Engagement Citoyen".',
    'inscription': 'Pour vous inscrire, utilisez le formulaire en bas de page ou consultez la section "Engagement Citoyen" pour toutes les options.',
    'inscrire': 'Pour vous inscrire, utilisez le formulaire en bas de page ou consultez la section "Engagement Citoyen" pour toutes les options.',
    'volontaire': 'Pour devenir volontaire, consultez la section "Engagement Citoyen" ou utilisez le formulaire d\'inscription en bas de page.',
    'aide': 'Je peux vous aider avec : le candidat, le bilan, la carte, la vision 2026-2031 (avec l\'unité nationale), les actualités, ou l\'engagement citoyen. Que souhaitez-vous savoir ?',
    'help': 'Je peux vous aider avec : le candidat, le bilan, la carte, la vision 2026-2031 (avec l\'unité nationale), les actualités, ou l\'engagement citoyen. Que souhaitez-vous savoir ?',
    'contact': 'Vous pouvez me poser vos questions ici directement, ou utiliser le formulaire en bas de page.',
    'merci': 'De rien ! N\'hésitez pas si vous avez d\'autres questions.',
    'au revoir': 'Au revoir ! N\'hésitez pas à revenir si vous avez des questions.',
    'default': 'Je comprends. Pourriez-vous être plus précis ? Je peux vous aider avec : le candidat, le bilan, la carte, la vision (avec l\'unité nationale), les actualités, ou l\'engagement citoyen.'
};

// Ouvrir/Fermer le chatbot
if (chatbotButton && chatbotWindow) {
    chatbotButton.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active')) {
            chatbotBadge.style.display = 'none';
            chatbotInput.focus();
        }
    });
}

if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });
}

// Fermer en cliquant en dehors
document.addEventListener('click', (e) => {
    if (chatbotWindow && chatbotWindow.classList.contains('active')) {
        if (!chatbotWindow.contains(e.target) && !chatbotButton.contains(e.target)) {
            chatbotWindow.classList.remove('active');
        }
    }
});

// Ajouter un message au chat
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isUser ? 'chatbot-message-user' : 'chatbot-message-bot'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'chatbot-message-content';
    contentDiv.innerHTML = `<p>${text}</p>`;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'chatbot-message-time';
    const now = new Date();
    timeDiv.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Générer une réponse automatique
function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Chercher une correspondance dans les réponses
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (key !== 'default' && message.includes(key)) {
            return response;
        }
    }
    
    return chatbotResponses.default;
}

// Envoyer un message
function sendMessage(message) {
    if (!message.trim()) return;
    
    // Ajouter le message de l'utilisateur
    addMessage(message, true);
    
    // Simuler un délai de réponse
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, false);
    }, 800);
}

// Gérer l'envoi du formulaire
if (chatbotForm) {
    chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = chatbotInput.value.trim();
        if (message) {
            sendMessage(message);
            chatbotInput.value = '';
        }
    });
}

// Boutons de réponse rapide
quickReplyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const reply = btn.getAttribute('data-reply');
        sendMessage(reply);
    });
});

// Afficher le badge après 3 secondes
setTimeout(() => {
    if (chatbotBadge && !chatbotWindow.classList.contains('active')) {
        chatbotBadge.style.display = 'flex';
    }
}, 3000);

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images (if you add more images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Keyboard navigation for slider
if (sliderControl) {
    sliderControl.addEventListener('keydown', (e) => {
        let value = parseInt(sliderControl.value);
        
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            value += e.key === 'ArrowRight' ? 5 : -5;
            value = Math.max(0, Math.min(100, value));
            sliderControl.value = value;
            
            if (afterImage) {
                afterImage.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
            }
        }
    });
}

// Focus management for mobile menu
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            // Focus first link when menu opens
            const firstLink = navMenu.querySelector('.nav-link');
            if (firstLink) {
                setTimeout(() => firstLink.focus(), 100);
            }
        }
    });
}

// ============================================
// TRUTH CARD FLIP (Section Vérité)
// ============================================

const truthCard = document.getElementById('truthCard');

if (truthCard) {
    truthCard.addEventListener('click', () => {
        truthCard.classList.toggle('flipped');
    });
    
    // Also allow keyboard interaction
    truthCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            truthCard.classList.toggle('flipped');
        }
    });
    
    // Make it focusable
    truthCard.setAttribute('tabindex', '0');
    truthCard.setAttribute('role', 'button');
    truthCard.setAttribute('aria-label', 'Cliquez pour voir la vérité sur cette rumeur');
}

// ============================================
// MILITANTS COUNTER ANIMATION
// ============================================

const counterNumber = document.getElementById('counterNumber');

if (counterNumber) {
    const targetNumber = 14300;
    const duration = 2000; // 2 seconds
    const increment = targetNumber / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < targetNumber) {
            counterNumber.textContent = Math.floor(current).toLocaleString('fr-FR');
            requestAnimationFrame(updateCounter);
        } else {
            counterNumber.textContent = targetNumber.toLocaleString('fr-FR');
        }
    };
    
    // Start animation when counter is visible
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCounter();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counterObserver.observe(counterNumber.parentElement);
}

// ============================================
// SHARE BUTTONS
// ============================================

document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = window.location.href;
        const text = btn.closest('.social-card').querySelector('.social-card-title')?.textContent || '';
        
        if (btn.classList.contains('share-whatsapp')) {
            window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
        } else if (btn.classList.contains('share-facebook')) {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        }
    });
});

// ============================================
// WHATSAPP FORM
// ============================================

const whatsappForm = document.getElementById('whatsappForm');

if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const phoneNumber = document.getElementById('whatsapp').value;
        const cleanNumber = phoneNumber.replace(/\D/g, ''); // Remove non-digits
        
        // Format: country code + number (adjust for your country)
        const formattedNumber = cleanNumber.startsWith('0') ? cleanNumber.substring(1) : cleanNumber;
        const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent('Bonjour, je souhaite m\'inscrire comme militant.')}`;
        
        // Here you would typically save to your backend
        console.log('Phone number:', formattedNumber);
        
        // Open WhatsApp or show success message
        alert('Merci ! Vous allez être redirigé vers WhatsApp.');
        // window.open(whatsappUrl, '_blank');
        
        whatsappForm.reset();
    });
}


// ============================================
// LIVE INDICATOR (Toggle for demo)
// ============================================

const liveIndicator = document.getElementById('liveIndicator');

// Uncomment to show LIVE indicator
// if (liveIndicator) {
//     liveIndicator.style.display = 'flex';
// }

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimized scroll handler
const optimizedScrollHandler = throttle(() => {
    updateActiveNavItem();
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// ============================================
// INTERACTIVE MAP (Carte SVG depuis GeoJSON avec D3.js - République du Congo)
// ============================================

// Données GeoJSON de la République du Congo (intégrées directement pour éviter CORS)
const congoGeoJSON = {
    "type": "FeatureCollection",
    "features": [{
        "type": "Feature",
        "properties": {
            "featurecla": "Admin-0 country",
            "name": "Republic of the Congo",
            "name_fr": "République du Congo"
        },
        "geometry": {
            "type": "Polygon",
            "coordinates": [[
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

// Données des réalisations
const realisationsData = [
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
        description: 'Amélioration des infrastructures portuaires avec nouveaux quais et équipements de manutention. Capacité doublée pour l\'exportation.',
        location: 'Pointe-Noire, Département du Kouilou',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&q=80',
        lat: -4.7791,
        lng: 11.8636
    },
    {
        id: 3,
        title: 'Hôpital Central de Dolisie',
        description: 'Modernisation complète de l\'hôpital avec nouveaux équipements médicaux. Capacité d\'accueil augmentée de 150 à 400 lits.',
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
        title: 'Marché Central d\'Ouesso',
        description: 'Rénovation complète du marché avec 150 stands modernes, système d\'éclairage solaire et sanitaires. 400 commerçants bénéficiaires.',
        location: 'Ouesso, Département de la Sangha',
        image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=300&fit=crop&q=80',
        lat: 1.6167,
        lng: 16.0500
    }
];

// Fonction pour charger le GeoJSON (maintenant intégré directement, plus besoin de fetch)
function loadGeoJSON() {
    return new Promise((resolve) => {
        // Les données GeoJSON sont déjà intégrées dans la constante congoGeoJSON
        // Plus besoin de fetch, donc pas de problème CORS
        resolve(congoGeoJSON);
    });
}

// Fonction pour créer la projection D3.js
function createProjection(geoJSON, svgWidth, svgHeight) {
    // Créer une projection Mercator initiale
    const projection = d3.geoMercator();
    
    // Créer un geoPath temporaire pour calculer les bounds
    const path = d3.geoPath().projection(projection);
    const bounds = path.bounds(geoJSON);
    
    // Calculer les dimensions du bounds
    const dx = bounds[1][0] - bounds[0][0];
    const dy = bounds[1][1] - bounds[0][1];
    
    // Calculer l'échelle et la translation avec padding
    const padding = 40;
    const scale = 0.95 / Math.max(dx / (svgWidth - padding), dy / (svgHeight - padding));
    const translateX = (svgWidth - dx * scale) / 2 - bounds[0][0] * scale;
    const translateY = (svgHeight - dy * scale) / 2 - bounds[0][1] * scale;
    
    // Appliquer les paramètres à la projection
    // Pour Mercator, on utilise directement l'échelle calculée
    projection
        .scale(scale)
        .translate([translateX, translateY]);
    
    return projection;
}

// Fonction pour convertir les coordonnées géographiques en coordonnées SVG avec D3.js
function geoToSVG(lng, lat, projection) {
    const point = projection([lng, lat]);
    return { x: point[0], y: point[1] };
}

// Fonction pour dessiner la carte SVG avec D3.js
function drawSVGMap() {
    console.log('Début du dessin de la carte...');
    const svg = document.getElementById('congoMap');
    if (!svg || !congoGeoJSON) {
        console.error('SVG ou GeoJSON manquant:', { svg: !!svg, geoJSON: !!congoGeoJSON });
        return;
    }
    
    console.log('SVG trouvé, GeoJSON chargé:', congoGeoJSON);
    
    // Vider le SVG avant de redessiner
    svg.innerHTML = '';
    
    const svgWidth = 1000;
    const svgHeight = 800;
    svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
    
    console.log('Dimensions SVG:', svgWidth, svgHeight);
    
    try {
        // Créer la projection D3.js - méthode simplifiée et directe
        const projection = d3.geoMercator()
            .center([15.0, -1.0]) // Centrer approximativement sur le Congo
            .scale(5000) // Échelle fixe pour le Congo
            .translate([svgWidth / 2, svgHeight / 2 + 40]); // Décaler vers le bas pour créer un espace en haut
        
        console.log('Projection créée avec centre:', [15.0, -1.0], 'échelle:', 5000);
        
        const geoPath = d3.geoPath().projection(projection);
        
        // Test de la projection avec un point
        const testPoint = projection([15.0, -1.0]);
        console.log('Point de test projeté:', testPoint);
        
        // Créer un groupe pour la carte
        const mapGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        mapGroup.setAttribute('class', 'map-group');
        
        // Dessiner la frontière du Congo avec D3.js
        congoGeoJSON.features.forEach((feature, index) => {
            const pathData = geoPath(feature);
            console.log(`Feature ${index} - Path data:`, pathData ? pathData.substring(0, 100) + '...' : 'null', 'Longueur:', pathData ? pathData.length : 0);
            
            if (pathData && pathData !== 'M0,0' && pathData.length > 10 && pathData !== 'MNaN,NaNLNaN,NaN') {
                const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                path.setAttribute('d', pathData);
                path.setAttribute('class', 'congo-border');
                path.setAttribute('fill', '#27AE60'); // Vert
                path.setAttribute('fill-opacity', '0.3');
                path.setAttribute('stroke', '#1e8449'); // Vert foncé
                path.setAttribute('stroke-width', '3');
                path.setAttribute('title', feature.properties.name || 'République du Congo');
                mapGroup.appendChild(path);
                console.log(`Path ${index} ajouté au SVG avec succès`);
            } else {
                console.warn(`Path data invalide pour feature ${index}:`, pathData);
            }
        });
        
        svg.appendChild(mapGroup);
        console.log('MapGroup ajouté au SVG, nombre d\'éléments:', mapGroup.children.length);
        
        // Dessiner les marqueurs
        realisationsData.forEach(realisation => {
            const point = geoToSVG(realisation.lng, realisation.lat, projection);
            
            // Vérifier que le point est valide
            if (point && !isNaN(point.x) && !isNaN(point.y)) {
                // Créer le cercle marqueur
                const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                marker.setAttribute('cx', point.x);
                marker.setAttribute('cy', point.y);
                marker.setAttribute('r', '8');
                marker.setAttribute('class', 'map-marker');
                marker.setAttribute('data-realisation', realisation.id);
                marker.setAttribute('title', realisation.title);
                marker.setAttribute('role', 'button');
                marker.setAttribute('aria-label', `Voir les détails de ${realisation.title}`);
                
                // Stocker la projection pour le positionnement du popup
                marker._projection = projection;
                
                // Ajouter l'événement de clic
                marker.addEventListener('click', () => showPopup(realisation, point));
                marker.addEventListener('mouseenter', () => {
                    marker.setAttribute('r', '12');
                });
                marker.addEventListener('mouseleave', () => {
                    if (!marker.classList.contains('active')) {
                        marker.setAttribute('r', '8');
                    }
                });
                
                svg.appendChild(marker);
            }
        });
        
        console.log('Carte dessinée avec succès');
    } catch (error) {
        console.error('Erreur lors du dessin de la carte:', error);
        console.error('Détails de l\'erreur:', error.stack);
    }
}

// Fonction pour afficher le popup
function showPopup(realisation, point) {
    const popup = document.getElementById('mapPopup');
    const popupImage = document.getElementById('popupImage');
    const popupTitle = document.getElementById('popupTitle');
    const popupDescription = document.getElementById('popupDescription');
    const popupLocation = document.getElementById('popupLocation');
    const wrapper = document.querySelector('.svg-map-wrapper');
    
    if (!popup || !wrapper) return;
    
    // Mettre à jour le contenu
    // Les IDs sont directement sur les spans
    if (popupTitle) {
        popupTitle.textContent = realisation.title;
    }
    
    if (popupDescription) {
        popupDescription.textContent = realisation.description;
    }
    
    if (popupLocation) {
        popupLocation.textContent = realisation.location;
    }
    
    if (popupImage) {
        popupImage.src = realisation.image;
        popupImage.alt = realisation.title;
    }
    
    // Positionner le popup
    const wrapperRect = wrapper.getBoundingClientRect();
    const svgRect = document.getElementById('congoMap').getBoundingClientRect();
    const popupWidth = 400;
    const popupHeight = 350;
    
    // Calculer la position relative au wrapper
    let left = (point.x / 1000) * svgRect.width + svgRect.left - wrapperRect.left - (popupWidth / 2);
    let top = (point.y / 800) * svgRect.height + svgRect.top - wrapperRect.top - popupHeight - 30;
    
    // Ajuster si le popup sort de la carte
    if (left < 10) left = 10;
    if (left + popupWidth > wrapperRect.width - 10) {
        left = wrapperRect.width - popupWidth - 10;
    }
    if (top < 10) {
        top = (point.y / 800) * svgRect.height + svgRect.top - wrapperRect.top + 30;
    }
    if (top + popupHeight > wrapperRect.height) {
        top = wrapperRect.height - popupHeight - 10;
    }
    
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
    popup.classList.add('active');
    
    // Marquer le marqueur comme actif
    document.querySelectorAll('.map-marker').forEach(m => {
        m.classList.remove('active');
        if (parseInt(m.getAttribute('data-realisation')) === realisation.id) {
            m.classList.add('active');
            m.setAttribute('r', '12');
        }
    });
}

// Fonction pour cacher le popup
function hidePopup() {
    const popup = document.getElementById('mapPopup');
    if (popup) {
        popup.classList.remove('active');
    }
    document.querySelectorAll('.map-marker').forEach(m => {
        m.classList.remove('active');
        m.setAttribute('r', '8');
    });
}

// Initialiser la carte avec D3.js
function initSVGMap() {
    // Vérifier que D3.js est chargé
    if (typeof d3 === 'undefined') {
        console.error('D3.js n\'est pas chargé. Veuillez inclure la bibliothèque D3.js.');
        // Réessayer après un court délai
        setTimeout(initSVGMap, 100);
        return;
    }
    
    // Vérifier que le SVG existe
    const svg = document.getElementById('congoMap');
    if (!svg) {
        console.error('L\'élément SVG avec l\'id "congoMap" n\'existe pas.');
        return;
    }
    
    // Charger le GeoJSON puis dessiner la carte
    loadGeoJSON()
        .then(() => {
            console.log('GeoJSON chargé avec succès:', congoGeoJSON);
            drawSVGMap();
        })
        .catch(error => {
            console.error('Erreur lors de l\'initialisation de la carte:', error);
        });
}

// Gérer la fermeture du popup
document.addEventListener('DOMContentLoaded', () => {
    const popupClose = document.getElementById('mapPopupClose');
    if (popupClose) {
        popupClose.addEventListener('click', hidePopup);
    }
    
    // Fermer en cliquant en dehors
    document.addEventListener('click', (e) => {
        const popup = document.getElementById('mapPopup');
        const wrapper = document.querySelector('.svg-map-wrapper');
        if (popup && popup.classList.contains('active')) {
            if (!wrapper.contains(e.target) || e.target.classList.contains('congo-border')) {
                hidePopup();
            }
        }
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hidePopup();
        }
    });
});

// Initialiser la carte après le chargement du DOM et de D3.js
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Attendre que D3.js soit chargé
        if (typeof d3 !== 'undefined') {
            initSVGMap();
        } else {
            // Réessayer après un court délai
            setTimeout(() => {
                if (typeof d3 !== 'undefined') {
                    initSVGMap();
                } else {
                    console.error('D3.js n\'a pas pu être chargé');
                }
            }, 500);
        }
    });
} else {
    // Le DOM est déjà chargé
    if (typeof d3 !== 'undefined') {
        initSVGMap();
    } else {
        setTimeout(() => {
            if (typeof d3 !== 'undefined') {
                initSVGMap();
            } else {
                console.error('D3.js n\'a pas pu être chargé');
            }
        }, 500);
    }
}

// ============================================
// VISION CAROUSEL
// ============================================

function initVisionCarousel() {
    const carousel = document.getElementById('visionCarousel');
    const track = document.getElementById('visionCarouselTrack');
    const prevBtn = document.getElementById('visionCarouselPrev');
    const nextBtn = document.getElementById('visionCarouselNext');
    const indicatorsContainer = document.getElementById('visionCarouselIndicators');
    
    if (!carousel || !track || !prevBtn || !nextBtn || !indicatorsContainer) return;
    
    const cards = track.querySelectorAll('.vision-axis-card');
    if (cards.length === 0) return;
    
    let currentIndex = 0;
    let cardsPerView = 1;
    
    // Calculer le nombre de cards visibles selon la largeur de l'écran
    function updateCardsPerView() {
        const width = window.innerWidth;
        if (width >= 1024) {
            cardsPerView = 3;
        } else if (width >= 768) {
            cardsPerView = 2;
        } else {
            cardsPerView = 1;
        }
    }
    
    // Créer les indicateurs
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        const totalSlides = Math.ceil(cards.length / cardsPerView);
        
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'vision-carousel-indicator';
            if (i === 0) indicator.classList.add('active');
            indicator.setAttribute('aria-label', `Aller à la slide ${i + 1}`);
            indicator.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    // Mettre à jour la position du carousel
    function updateCarousel() {
        if (cards.length === 0) return;
        
        // Calculer la largeur d'une slide complète (cardsPerView cards + gaps)
        const cardWidth = cards[0].offsetWidth;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        // Largeur totale d'une slide = largeur des cards + gaps entre elles
        const slideWidth = (cardWidth * cardsPerView) + (gap * (cardsPerView - 1));
        const translateX = -(currentIndex * slideWidth);
        track.style.transform = `translateX(${translateX}px)`;
        
        // Mettre à jour les boutons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= Math.ceil(cards.length / cardsPerView) - 1;
        
        // Mettre à jour les indicateurs
        const indicators = indicatorsContainer.querySelectorAll('.vision-carousel-indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Aller à une slide spécifique
    function goToSlide(index) {
        const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateCarousel();
    }
    
    // Slide suivante
    function nextSlide() {
        const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    }
    
    // Slide précédente
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }
    
    // Événements
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Gestion du redimensionnement
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateCardsPerView();
            createIndicators();
            currentIndex = 0;
            updateCarousel();
        }, 250);
    });
    
    // Initialisation
    updateCardsPerView();
    createIndicators();
    updateCarousel();
    
    // Navigation au clavier
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Rendre le carousel focusable pour la navigation clavier
    carousel.setAttribute('tabindex', '0');
}

// Initialiser le carousel après le chargement du DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisionCarousel);
} else {
    initVisionCarousel();
}

// ============================================
// TEXT SLIDE EFFECT - HERO TITLE
// ============================================

function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const texts = ['FORT', 'UNIS', 'PROSPÈRE'];
    let currentTextIndex = 0;
    const changeInterval = 3000; // Durée d'affichage de chaque texte (3 secondes)

    function changeText() {
        // Ajouter la classe pour l'animation de sortie (vers le haut)
        typingElement.classList.add('slide-out-up');
        
        setTimeout(() => {
            // Changer le texte
            currentTextIndex = (currentTextIndex + 1) % texts.length;
            typingElement.textContent = texts[currentTextIndex];
            
            // Retirer la classe de sortie et ajouter la classe d'entrée (depuis le bas)
            typingElement.classList.remove('slide-out-up');
            typingElement.classList.add('slide-in-bottom');
            
            // Retirer la classe d'entrée après l'animation
            setTimeout(() => {
                typingElement.classList.remove('slide-in-bottom');
            }, 600);
        }, 300); // Délai pour l'animation de sortie
    }

    // Démarrer l'effet après un court délai
    setTimeout(() => {
        changeText();
        // Répéter l'effet
        setInterval(changeText, changeInterval);
    }, 2000);
}

// Initialiser l'effet de typing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTypingEffect);
} else {
    initTypingEffect();
}

