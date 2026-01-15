import Hero from '../components/Hero';
import CandidatSection from '../components/sections/CandidatSection';
import BilanSection from '../components/sections/BilanSection';
import VisionSection from '../components/sections/VisionSection';
import ActualitesSection from '../components/sections/ActualitesSection';
import EngagementSection from '../components/sections/EngagementSection';
import Footer from '../components/Footer';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const HomePage = () => {
  useSmoothScroll();

  return (
    <>
      <Hero />
      <CandidatSection />
      <BilanSection />
      <VisionSection />
      <ActualitesSection />
      <EngagementSection />
      <Footer />
    </>
  );
};

export default HomePage;

