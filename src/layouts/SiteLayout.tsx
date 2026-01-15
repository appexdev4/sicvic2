import { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import Chatbot from '../components/Chatbot';

interface SiteLayoutProps {
  children: ReactNode;
}

const SiteLayout = ({ children }: SiteLayoutProps) => {
  return (
    <>
      <Navbar />
      {children}
      <Chatbot />
    </>
  );
};

export default SiteLayout;

