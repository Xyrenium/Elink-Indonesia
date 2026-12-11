import { useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ServiceCategoryId } from './data/services';
import { AboutSection, MainPage } from './types/navigation';
import { Navbar } from './components/Navbar';
import { MorphingConsultCta } from './components/MorphingConsultCta';
import { Footer } from './components/Footer';
import { SeoHeadManager } from './components/SeoHeadManager';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { ContactView } from './views/ContactView';
import { getRoutePath, parseRoutePath } from './utils/seoRoutes';

function AppShell() {
  const { lang, setLang } = useLanguage();
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRoutePath(window.location.pathname).state
      : { page: 'beranda' as MainPage, aboutSection: 'profil' as AboutSection, focusedService: null };

  const [activePage, setActivePage] = useState<MainPage>(initialRoute.page);
  const [aboutSection, setAboutSection] = useState<AboutSection>(initialRoute.aboutSection);
  const [focusedService, setFocusedService] = useState<ServiceCategoryId | null>(
    initialRoute.focusedService
  );
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const isPoppingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 140;
      setScrolledPastHero((prev) => (prev === next ? prev : next));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  useEffect(() => {
    const handlePopState = () => {
      isPoppingRef.current = true;
      const parsed = parseRoutePath(window.location.pathname);
      setActivePage(parsed.state.page);
      setAboutSection(parsed.state.aboutSection);
      setFocusedService(parsed.state.focusedService);
      if (parsed.explicitLang && parsed.explicitLang !== lang) {
        setLang(parsed.explicitLang);
      }
      window.scrollTo({ top: 0 });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [lang, setLang]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextPath = getRoutePath(
      { page: activePage, aboutSection, focusedService },
      lang
    );
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    if (window.location.pathname !== nextPath) {
      window.history.replaceState(null, '', nextPath);
    }
  }, [lang, activePage, aboutSection, focusedService]);

  const handleNavigate = (
    page: MainPage,
    options?: { aboutSection?: AboutSection; serviceId?: ServiceCategoryId | null }
  ) => {
    const nextAbout = options?.aboutSection ?? aboutSection;
    const nextService =
      options && 'serviceId' in options
        ? (options.serviceId ?? null)
        : page !== 'layanan'
          ? null
          : focusedService;

    setActivePage(page);
    if (options?.aboutSection) {
      setAboutSection(options.aboutSection);
    }
    if (options && 'serviceId' in options) {
      setFocusedService(options.serviceId ?? null);
    } else if (page !== 'layanan') {
      setFocusedService(null);
    }

    if (typeof window !== 'undefined') {
      const nextPath = getRoutePath(
        { page, aboutSection: nextAbout, focusedService: nextService },
        lang
      );
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAboutSection = (sec: AboutSection) => {
    setAboutSection(sec);
    if (typeof window !== 'undefined') {
      const nextPath = getRoutePath(
        { page: 'tentang', aboutSection: sec, focusedService: null },
        lang
      );
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
    }
  };

  const handleFocusService = (id: ServiceCategoryId | null) => {
    setFocusedService(id);
    if (typeof window !== 'undefined') {
      const nextPath = getRoutePath(
        { page: 'layanan', aboutSection, focusedService: id },
        lang
      );
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
    }
  };

  const isFloatingCta = activePage !== 'beranda' || scrolledPastHero;

  return (
    <div className="min-h-screen flex flex-col bg-[#07172E] text-white">
      <SeoHeadManager
        activePage={activePage}
        aboutSection={aboutSection}
        focusedService={focusedService}
      />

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
            onSelectSection={handleSelectAboutSection}
          />
        )}

        {activePage === 'layanan' && (
          <ServicesView
            focusedService={focusedService}
            onFocusService={handleFocusService}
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
