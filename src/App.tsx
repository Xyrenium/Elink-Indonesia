import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ServiceCategoryId } from './data/services';
import { AboutSection, MainPage } from './types/navigation';
import { Navbar } from './components/Navbar';
import { MorphingConsultCta } from './components/MorphingConsultCta';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { ContactView } from './views/ContactView';

function AppShell() {
  const [activePage, setActivePage] = useState<MainPage>('beranda');
  const [aboutSection, setAboutSection] = useState<AboutSection>('profil');
  const [focusedService, setFocusedService] = useState<ServiceCategoryId | null>(null);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 140;
      setScrolledPastHero((prev) => (prev === next ? prev : next));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const handleNavigate = (
    page: MainPage,
    options?: { aboutSection?: AboutSection; serviceId?: ServiceCategoryId | null }
  ) => {
    setActivePage(page);
    if (options?.aboutSection) {
      setAboutSection(options.aboutSection);
    }
    if (options && 'serviceId' in options) {
      setFocusedService(options.serviceId ?? null);
    } else if (page !== 'layanan') {
      setFocusedService(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isFloatingCta = activePage !== 'beranda' || scrolledPastHero;

  return (
    <div className="min-h-screen flex flex-col bg-[#07172E] text-white">
      <Navbar
        activePage={activePage}
        activeAboutSection={aboutSection}
        focusedService={focusedService}
        onNavigate={handleNavigate}
      />

      <main className="relative z-10 flex-1">
        {activePage === 'beranda' && (
          <HomeView
            isFloatingCta={isFloatingCta}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'tentang' && (
          <AboutView
            activeSection={aboutSection}
            onSelectSection={(sec) => setAboutSection(sec)}
          />
        )}

        {activePage === 'layanan' && (
          <ServicesView
            focusedService={focusedService}
            onFocusService={(id) => setFocusedService(id)}
          />
        )}

        {activePage === 'kontak' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MorphingConsultCta isFloating={isFloatingCta} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
