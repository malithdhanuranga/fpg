import { useCallback, useEffect, useState } from 'react';
import { fetchPublicContent } from './api/cmsClient';
import { DEFAULT_CMS_CONTENT } from './data/defaultContent';
import { useTheme } from './hooks/useTheme';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { LandingPage } from './pages/LandingPage';
import type { CmsContent } from './types/cms';

type RouteView = 'landing' | 'contact' | 'admin';

function readRoute(): RouteView {
  if (window.location.pathname.startsWith('/admin')) return 'admin';
  if (window.location.pathname.startsWith('/contact')) return 'contact';
  return 'landing';
}

export function App() {
  const [route, setRoute] = useState<RouteView>(readRoute);
  const [content, setContent] = useState<CmsContent>(DEFAULT_CMS_CONTENT);
  const { preference, systemTheme, resolvedTheme, setPreference } = useTheme();

  const loadContent = useCallback(async () => {
    const data = await fetchPublicContent();
    setContent(data);
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  useEffect(() => {
    const onPopState = () => setRoute(readRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (next: RouteView) => {
    const path = next === 'admin' ? '/admin' : next === 'contact' ? '/contact' : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(next);
  };

  useEffect(() => {
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (route === 'admin') {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [route]);

  if (route === 'admin') {
    return (
      <AdminPage
        content={content}
        themePreference={preference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onRefreshContent={loadContent}
        onNavigateHome={() => navigate('landing')}
      />
    );
  }

  if (route === 'contact') {
    return (
      <ContactPage
        settings={content.settings}
        themePreference={preference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onNavigateHome={() => navigate('landing')}
      />
    );
  }

  return (
    <LandingPage
      content={content}
      themePreference={preference}
      systemTheme={systemTheme}
      resolvedTheme={resolvedTheme}
      onThemeChange={setPreference}
      onNavigateContact={() => navigate('contact')}
    />
  );
}

export default App;
