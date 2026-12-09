import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  ChevronDown,
  Home,
  PhoneCall,
  Wrench,
  X,
} from 'lucide-react';
import { SERVICES, ServiceCategoryId } from '../data/services';
import { AboutSection, MainPage } from '../types/navigation';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activePage: MainPage;
  activeAboutSection: AboutSection;
  focusedService: ServiceCategoryId | null;
  onNavigate: (
    page: MainPage,
    options?: { aboutSection?: AboutSection; serviceId?: ServiceCategoryId | null }
  ) => void;
}

const ABOUT_SUBMENUS: { id: AboutSection; label: string; desc: string }[] = [
  {
    id: 'profil',
    label: 'Profil Perusahaan',
    desc: 'Kapabilitas teknik dan legalitas resmi PT Energi Lintang Kalima',
  },
  {
    id: 'visi-misi',
    label: 'Visi Misi',
    desc: 'Komitmen mutu layanan, keselamatan kerja 3S, dan efisiensi industri',
  },
  {
    id: 'klien',
    label: 'Klien Kami',
    desc: 'Kepercayaan mitra korporasi dan fasilitas industri nasional',
  },
];

export function Navbar({
  activePage,
  activeAboutSection,
  focusedService,
  onNavigate,
}: NavbarProps) {
  const [desktopDropdown, setDesktopDropdown] = useState<'tentang' | 'layanan' | null>(null);
  const [mobileSheet, setMobileSheet] = useState<'tentang' | 'layanan' | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopDropdown(null);
        setMobileSheet(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const openDesktopDropdown = (menu: 'tentang' | 'layanan') => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDesktopDropdown(menu);
  };

  const scheduleCloseDesktop = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setDesktopDropdown(null);
    }, 140);
  };

  const handleDesktopSelectAbout = (section: AboutSection) => {
    setDesktopDropdown(null);
    onNavigate('tentang', { aboutSection: section });
  };

  const handleDesktopSelectService = (serviceId: ServiceCategoryId) => {
    setDesktopDropdown(null);
    onNavigate('layanan', { serviceId });
  };

  return (
    <>
      {/* Desktop & Mobile Top Header (3-zone contract on desktop, ultra-compact brand bar on mobile) */}
      <header className="sticky top-0 z-40 border-b border-[#C8962E]/35 bg-[#07172E]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <BrandMark onClick={() => onNavigate('beranda')} />

          {/* Zone 2: Desktop 4 Main Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Navigasi Utama"
          >
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activePage === 'beranda'
                  ? 'text-[#F0CE75]'
                  : 'text-slate-200 hover:text-[#E5BE5E]'
              }`}
            >
              Beranda
              {activePage === 'beranda' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] gold-gradient-bg" />
              )}
            </button>

            {/* Tentang Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDesktopDropdown('tentang')}
              onMouseLeave={scheduleCloseDesktop}
            >
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((prev) => (prev === 'tentang' ? null : 'tentang'))
                }
                aria-expanded={desktopDropdown === 'tentang'}
                className={`relative flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePage === 'tentang'
                    ? 'text-[#F0CE75]'
                    : 'text-slate-200 hover:text-[#E5BE5E]'
                }`}
              >
                <span>Tentang</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    desktopDropdown === 'tentang' ? 'rotate-180 text-[#E5BE5E]' : ''
                  }`}
                />
                {activePage === 'tentang' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] gold-gradient-bg" />
                )}
              </button>

              <AnimatePresence>
                {desktopDropdown === 'tentang' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full mt-2 w-80 rounded border border-[#C8962E]/45 bg-[#07172E] p-2 shadow-2xl"
                  >
                    {ABOUT_SUBMENUS.map((item) => {
                      const isCurrent =
                        activePage === 'tentang' && activeAboutSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleDesktopSelectAbout(item.id)}
                          className={`w-full rounded px-3.5 py-3 text-left transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#0D2546] text-[#F0CE75] border border-[#C8962E]/40'
                              : 'text-slate-200 hover:bg-[#0D2546]/80 hover:text-white'
                          }`}
                        >
                          <div className="text-sm font-semibold">{item.label}</div>
                          <div className="mt-0.5 text-xs text-slate-400 leading-snug">
                            {item.desc}
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Layanan Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDesktopDropdown('layanan')}
              onMouseLeave={scheduleCloseDesktop}
            >
              <button
                type="button"
                onClick={() =>
                  setDesktopDropdown((prev) => (prev === 'layanan' ? null : 'layanan'))
                }
                aria-expanded={desktopDropdown === 'layanan'}
                className={`relative flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePage === 'layanan'
                    ? 'text-[#F0CE75]'
                    : 'text-slate-200 hover:text-[#E5BE5E]'
                }`}
              >
                <span>Layanan</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    desktopDropdown === 'layanan' ? 'rotate-180 text-[#E5BE5E]' : ''
                  }`}
                />
                {activePage === 'layanan' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] gold-gradient-bg" />
                )}
              </button>

              <AnimatePresence>
                {desktopDropdown === 'layanan' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[460px] rounded border border-[#C8962E]/45 bg-[#07172E] p-2.5 shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICES.map((service) => {
                        const isSelected =
                          activePage === 'layanan' && focusedService === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => handleDesktopSelectService(service.id)}
                            className={`rounded px-3 py-2.5 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#0D2546] text-[#F0CE75] border border-[#C8962E]/40'
                                : 'text-slate-200 hover:bg-[#0D2546]/80 hover:text-white'
                            }`}
                          >
                            <div className="font-mono text-[11px] text-[#E5BE5E]">
                              {service.index}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold leading-snug">
                              {service.menuLabel}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 border-t border-[#C8962E]/25 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDesktopDropdown(null);
                          onNavigate('layanan', { serviceId: null });
                        }}
                        className="w-full rounded bg-[#0D2546] px-3 py-2 text-center text-xs font-semibold text-[#F0CE75] hover:bg-[#13325E] transition-colors cursor-pointer"
                      >
                        Lihat Semua Kategori Layanan
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activePage === 'kontak'
                  ? 'text-[#F0CE75]'
                  : 'text-slate-200 hover:text-[#E5BE5E]'
              }`}
            >
              Kontak
              {activePage === 'kontak' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] gold-gradient-bg" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile App-Like Bottom Navigation Dock (< md) */}
      <nav
        aria-label="Navigasi Mobile"
        className="fixed inset-x-0 bottom-0 z-50 md:hidden border-t border-[#C8962E]/60 bg-[#07172E]/98 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
      >
        <div className="grid h-16 grid-cols-4 items-center px-1">
          <button
            type="button"
            onClick={() => {
              setMobileSheet(null);
              onNavigate('beranda');
            }}
            className={`relative flex h-12 flex-col items-center justify-center gap-1 rounded transition-colors cursor-pointer ${
              activePage === 'beranda' && !mobileSheet
                ? 'text-[#F0CE75]'
                : 'text-slate-300'
            }`}
          >
            {activePage === 'beranda' && !mobileSheet && (
              <span className="absolute top-0 h-[2px] w-8 gold-gradient-bg rounded-full" />
            )}
            <Home className="h-4 w-4" />
            <span className="text-[11px] font-medium whitespace-nowrap">Beranda</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileSheet((prev) => (prev === 'tentang' ? null : 'tentang'))
            }
            className={`relative flex h-12 flex-col items-center justify-center gap-1 rounded transition-colors cursor-pointer ${
              activePage === 'tentang' || mobileSheet === 'tentang'
                ? 'text-[#F0CE75]'
                : 'text-slate-300'
            }`}
          >
            {(activePage === 'tentang' || mobileSheet === 'tentang') && (
              <span className="absolute top-0 h-[2px] w-8 gold-gradient-bg rounded-full" />
            )}
            <Building2 className="h-4 w-4" />
            <span className="text-[11px] font-medium whitespace-nowrap">Tentang</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileSheet((prev) => (prev === 'layanan' ? null : 'layanan'))
            }
            className={`relative flex h-12 flex-col items-center justify-center gap-1 rounded transition-colors cursor-pointer ${
              activePage === 'layanan' || mobileSheet === 'layanan'
                ? 'text-[#F0CE75]'
                : 'text-slate-300'
            }`}
          >
            {(activePage === 'layanan' || mobileSheet === 'layanan') && (
              <span className="absolute top-0 h-[2px] w-8 gold-gradient-bg rounded-full" />
            )}
            <Wrench className="h-4 w-4" />
            <span className="text-[11px] font-medium whitespace-nowrap">Layanan</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileSheet(null);
              onNavigate('kontak');
            }}
            className={`relative flex h-12 flex-col items-center justify-center gap-1 rounded transition-colors cursor-pointer ${
              activePage === 'kontak' && !mobileSheet
                ? 'text-[#F0CE75]'
                : 'text-slate-300'
            }`}
          >
            {activePage === 'kontak' && !mobileSheet && (
              <span className="absolute top-0 h-[2px] w-8 gold-gradient-bg rounded-full" />
            )}
            <PhoneCall className="h-4 w-4" />
            <span className="text-[11px] font-medium whitespace-nowrap">Kontak</span>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Sheet for Tentang & Layanan Submenus */}
      <AnimatePresence>
        {mobileSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setMobileSheet(null)}
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-x-0 bottom-16 z-50 rounded-t-xl border-t border-[#C8962E]/60 bg-[#07172E] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#C8962E]/25 pb-3">
                <h3 className="font-display text-base font-semibold text-[#F0CE75]">
                  {mobileSheet === 'tentang' ? 'Tentang Perusahaan' : 'Kategori Layanan'}
                </h3>
                <button
                  type="button"
                  onClick={() => setMobileSheet(null)}
                  className="flex h-8 w-8 items-center justify-center rounded border border-[#C8962E]/40 text-slate-300 hover:text-white"
                  aria-label="Tutup menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {mobileSheet === 'tentang' ? (
                <div className="space-y-2">
                  {ABOUT_SUBMENUS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMobileSheet(null);
                        onNavigate('tentang', { aboutSection: item.id });
                      }}
                      className="w-full rounded border border-[#C8962E]/25 bg-[#0D2546] px-4 py-3 text-left transition-colors active:border-[#E5BE5E]"
                    >
                      <div className="text-sm font-semibold text-white">{item.label}</div>
                      <div className="mt-0.5 text-xs text-slate-300">{item.desc}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 max-h-[52vh] overflow-y-auto pr-1">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setMobileSheet(null);
                        onNavigate('layanan', { serviceId: service.id });
                      }}
                      className="flex items-center gap-3 rounded border border-[#C8962E]/25 bg-[#0D2546] px-4 py-3 text-left transition-colors active:border-[#E5BE5E]"
                    >
                      <span className="font-mono text-xs text-[#E5BE5E] shrink-0">
                        {service.index}
                      </span>
                      <span className="text-sm font-medium text-white">
                        {service.menuLabel}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSheet(null);
                      onNavigate('layanan', { serviceId: null });
                    }}
                    className="mt-1 w-full rounded border border-[#E5BE5E]/70 gold-gradient-bg px-4 py-3 text-center text-sm font-semibold text-[#07172E]"
                  >
                    Lihat Seluruh Layanan
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
