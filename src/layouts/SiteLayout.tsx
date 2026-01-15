import { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import Chatbot from '../components/Chatbot';

interface SiteLayoutProps {
  children: ReactNode;
  hideNavbar?: boolean;
}

const SiteLayout = ({ children, hideNavbar = false }: SiteLayoutProps) => {
  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
      <Chatbot />
    </>
  );
};

export default SiteLayout;

