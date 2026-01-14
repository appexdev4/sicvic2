import { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: "Bonjour ! 👋 Comment puis-je vous aider aujourd'hui ?",
      isUser: false,
      time: 'Maintenant'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showBadge, setShowBadge] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatbotResponses: Record<string, string> = {
    'bonjour': "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
    'salut': "Salut ! Je suis là pour répondre à vos questions.",
    'réalisations': "Nous avons réalisé plus de 500 projets à travers le pays ! Explorez la section \"Le Bilan\" pour voir tous les détails.",
    'bilan': "Notre bilan est impressionnant : 500+ réalisations, 50K+ personnes touchées. Explorez la section \"Le Bilan\" pour plus de détails.",
    'vision': "Notre vision 2026-2031 comprend 5 grands axes : industrialisation, emploi des jeunes, transformation numérique, souveraineté économique et développement local.",
    'candidat': "Découvrez l'expérience, le leadership et la stature internationale de notre candidat dans la section \"Le Candidat\".",
    'actualités': "Suivez la campagne en direct dans la section \"Actualités & Terrain\".",
    'engagement': "Rejoignez le mouvement ! Inscrivez-vous comme volontaire, recevez les infos de campagne, partagez le programme.",
    'inscription': "Pour vous inscrire, utilisez le formulaire en bas de page ou consultez la section \"Engagement Citoyen\".",
    'default': "Je comprends. Pourriez-vous être plus précis ? Je peux vous aider avec : le candidat, le bilan, la vision, les actualités, ou l'engagement citoyen."
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowBadge(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShowBadge(false);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase().trim();
    
    for (const [key, response] of Object.entries(chatbotResponses)) {
      if (key !== 'default' && message.includes(key)) {
        return response;
      }
    }
    
    return chatbotResponses.default;
  };

  const sendMessage = (message: string) => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      text: message,
      isUser: true,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botResponse: ChatMessage = {
        text: getBotResponse(message),
        isUser: false,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  return (
    <div className="chatbot-widget" id="chatbotWidget">
      <button
        className="chatbot-button"
        id="chatbotButton"
        aria-label="Ouvrir le chat"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        {showBadge && (
          <span className="chatbot-badge" id="chatbotBadge">1</span>
        )}
      </button>
      
      <div className={`chatbot-window ${isOpen ? 'active' : ''}`} id="chatbotWindow">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="chatbot-header-text">
                <h4 className="chatbot-title">Support</h4>
                <span className="chatbot-status">En ligne</span>
              </div>
            </div>
            <button
              className="chatbot-close"
              id="chatbotClose"
              aria-label="Fermer le chat"
              onClick={() => setIsOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          
          <div className="chatbot-messages" id="chatbotMessages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message ${message.isUser ? 'chatbot-message-user' : 'chatbot-message-bot'}`}
              >
                <div className="chatbot-message-content">
                  <p>{message.text}</p>
                </div>
                <div className="chatbot-message-time">{message.time}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="chatbot-quick-replies" id="chatbotQuickReplies">
            <button
              className="quick-reply-btn"
              onClick={() => handleQuickReply("Je veux en savoir plus sur les réalisations")}
            >
              Réalisations
            </button>
            <button
              className="quick-reply-btn"
              onClick={() => handleQuickReply("Comment m'inscrire ?")}
            >
              Inscription
            </button>
            <button
              className="quick-reply-btn"
              onClick={() => handleQuickReply("Vérifier une information")}
            >
              Vérification
            </button>
          </div>
          
          <div className="chatbot-input-container">
            <form className="chatbot-form" id="chatbotForm" onSubmit={handleSubmit}>
              <input
                type="text"
                id="chatbotInput"
                className="chatbot-input"
                placeholder="Tapez votre message..."
                autoComplete="off"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button type="submit" className="chatbot-send" aria-label="Envoyer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          </div>
      </div>
    </div>
  );
};

export default Chatbot;

