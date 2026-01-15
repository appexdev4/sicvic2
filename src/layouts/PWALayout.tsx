import { ReactNode } from 'react';
import { PWAProvider } from '../contexts/PWAContext';
import PWATabBar from '../components/pwa/PWATabBar';

interface PWALayoutProps {
  children: ReactNode;
}

const PWALayout = ({ children }: PWALayoutProps) => {
  return (
    <PWAProvider>
      <div className="pwa-app">
        <main className="pwa-main">
          {children}
        </main>
        <PWATabBar />
      </div>
    </PWAProvider>
  );
};

export default PWALayout;

