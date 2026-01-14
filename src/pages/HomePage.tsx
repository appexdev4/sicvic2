import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CandidatSection from '../components/sections/CandidatSection';
import BilanSection from '../components/sections/BilanSection';
import VisionSection from '../components/sections/VisionSection';
import ActualitesSection from '../components/sections/ActualitesSection';
import EngagementSection from '../components/sections/EngagementSection';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import PWAInstallPrompt from '../components/PWAInstallPrompt';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const HomePage = () => {
  useSmoothScroll();

  return (
    <>
      <Navbar />
      <Hero />
      <CandidatSection />
      <BilanSection />
      <VisionSection />
      <ActualitesSection />
      <EngagementSection />
      <Footer />
      <Chatbot />
      <PWAInstallPrompt />
    </>
  );
};

export default HomePage;

