import { useCallback, useEffect, useState } from 'react';
import { fetchPublicContent } from './api/cmsClient';
import { PageLayout } from './components/PageLayout';
import { DEFAULT_CMS_CONTENT } from './data/defaultContent';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BecomePartnerPage } from './pages/BecomePartnerPage';
import { BrandsPage } from './pages/BrandsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { EsgPage } from './pages/EsgPage';
import { LandingPage } from './pages/LandingPage';
import { LegalPage } from './pages/LegalPage';
import { PartnersPage } from './pages/PartnersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import type { CmsContent } from './types/cms';

function readFullLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

export function App() {
  const [loc, setLoc] = useState(readFullLocation);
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
    const onPopState = () => setLoc(readFullLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname;
    const nextSearch = url.search;
    if (window.location.pathname !== nextPath || window.location.search !== nextSearch) {
      window.history.pushState({}, '', `${nextPath}${nextSearch}`);
    }
    setLoc({ pathname: nextPath, search: nextSearch });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isAdmin = loc.pathname.startsWith('/admin');

  useEffect(() => {
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (isAdmin) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [isAdmin]);

  if (isAdmin) {
    return (
      <AdminPage
        content={content}
        themePreference={preference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onRefreshContent={loadContent}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  if (loc.pathname === '/' || loc.pathname === '') {
    return (
      <LandingPage
        content={content}
        themePreference={preference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={setPreference}
        onNavigate={navigate}
      />
    );
  }

  const renderInnerPage = () => {
    const p = loc.pathname.replace(/\/+$/, '') || '/';

    if (p === '/about') {
      return <AboutPage settings={content.settings} onNavigate={navigate} />;
    }
    if (p === '/solutions') {
      return <SolutionsPage slices={content.slices} onNavigate={navigate} />;
    }
    if (p.startsWith('/solutions/')) {
      const slug = p.slice('/solutions/'.length);
      return <SolutionDetailPage slug={slug} slices={content.slices} onNavigate={navigate} />;
    }
    if (p === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (p === '/brands') {
      return <BrandsPage onNavigate={navigate} />;
    }
    if (p === '/partners') {
      return <PartnersPage onNavigate={navigate} />;
    }
    if (p === '/become-a-partner') {
      return <BecomePartnerPage settings={content.settings} />;
    }
    if (p === '/resources') {
      return <ResourcesPage onNavigate={navigate} />;
    }
    if (p === '/esg') {
      return <EsgPage settings={content.settings} />;
    }
    if (p === '/careers') {
      return <CareersPage settings={content.settings} />;
    }
    if (p === '/contact') {
      const params = new URLSearchParams(loc.search);
      return (
        <ContactPage
          settings={content.settings}
          initialCategory={params.get('category') || undefined}
        />
      );
    }
    if (p === '/privacy-policy') {
      return <LegalPage type="privacy" settings={content.settings} />;
    }
    if (p === '/terms-and-conditions') {
      return <LegalPage type="terms" settings={content.settings} />;
    }
    if (p === '/quality-assurance-policy') {
      return <LegalPage type="quality" settings={content.settings} />;
    }

    // Fallback: route unknown paths cleanly to Solutions hub
    return <SolutionsPage slices={content.slices} onNavigate={navigate} />;
  };

  return (
    <PageLayout
      settings={content.settings}
      slices={content.slices}
      navLinks={content.navLinks}
      currentPath={loc.pathname}
      themePreference={preference}
      systemTheme={systemTheme}
      resolvedTheme={resolvedTheme}
      onThemeChange={setPreference}
      onNavigate={navigate}
    >
      {renderInnerPage()}
    </PageLayout>
  );
}

export default App;
