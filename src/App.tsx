import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { PageRoute } from './data/agencyData';
import { AboutPage } from './pages/AboutPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { HomePage } from './pages/HomePage';
import { OurWorksPage } from './pages/OurWorksPage';
import { ServicesPage } from './pages/ServicesPage';

function getInitialRoute(): { page: PageRoute; activeNav: 'home' | 'about' | 'services' | 'works' | 'packages' | 'contact' } {
  const hash = window.location.hash.replace('#', '');
  switch (hash) {
    case 'about-us':
      return { page: 'about', activeNav: 'about' };
    case 'services':
      return { page: 'services', activeNav: 'services' };
    case 'our-works':
      return { page: 'works', activeNav: 'works' };
    case 'packages':
      return { page: 'home', activeNav: 'packages' };
    case 'contact-us':
      return { page: 'contact', activeNav: 'contact' };
    default:
      return { page: 'home', activeNav: 'home' };
  }
}

export default function App() {
  const initial = getInitialRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [activeNav, setActiveNav] = useState<'home' | 'about' | 'services' | 'works' | 'packages' | 'contact'>(
    initial.activeNav
  );
  const [preselectedService, setPreselectedService] = useState<string>('');

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (sectionId === 'packages') {
      setActiveNav('packages');
      window.history.replaceState(null, '', '#packages');
      setTimeout(() => {
        const el = document.getElementById('packages');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
      return;
    }

    const navMap: Record<PageRoute, 'home' | 'about' | 'services' | 'works' | 'contact'> = {
      home: 'home',
      about: 'about',
      services: 'services',
      works: 'works',
      contact: 'contact',
    };
    const hashMap: Record<PageRoute, string> = {
      home: '#home',
      about: '#about-us',
      services: '#services',
      works: '#our-works',
      contact: '#contact-us',
    };

    setActiveNav(navMap[page]);
    window.history.replaceState(null, '', hashMap[page]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForContact = (serviceName: string) => {
    setPreselectedService(serviceName);
    navigateTo('contact');
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next.page);
      setActiveNav(next.activeNav);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <Layout currentPage={currentPage} activeNav={activeNav} onNavigate={navigateTo}>
      {currentPage === 'home' && (
        <HomePage
          onNavigate={navigateTo}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
      )}
      {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
      {currentPage === 'services' && (
        <ServicesPage
          onNavigate={navigateTo}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
      )}
      {currentPage === 'works' && (
        <OurWorksPage
          onNavigate={navigateTo}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
      )}
      {currentPage === 'contact' && <ContactUsPage preselectedService={preselectedService} />}
    </Layout>
  );
}
