import { ReactNode } from 'react';
import { PWAProvider } from '../contexts/PWAContext';
import PWAAppBar from '../components/pwa/PWAAppBar';
import PWATabBar from '../components/pwa/PWATabBar';

interface PWALayoutProps {
  children: ReactNode;
  pageTitle?: string;
}

const PWALayout = ({ children, pageTitle }: PWALayoutProps) => {
  return (
    <PWAProvider>
      <div className="pwa-app">
        <PWAAppBar title={pageTitle} />
        <main className="pwa-main">
          {children}
        </main>
        <PWATabBar />
      </div>
    </PWAProvider>
  );
};

export default PWALayout;

