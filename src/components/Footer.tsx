import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/company';
import { AboutSection, MainPage } from '../types/navigation';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (
    page: MainPage,
    options?: { aboutSection?: AboutSection }
  ) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { lang } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-[#C8962E]/40 bg-[#051021] pb-20 md:pb-8 pt-10 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <BrandMark onClick={() => onNavigate('beranda')} />
          </div>
          <p className="text-[11px] xl:text-xs leading-relaxed text-slate-400 md:whitespace-nowrap">
            {lang === 'en'
              ? 'Consultant - Certification - Inspection & Assessment - Service & Installer - Welding Inspector & NDT - Technical & Manpower'
              : 'Consultant - Certification - Inspection & Assessment - Service & Installer - Welding Inspector & NDT - Technical & Manpower'}
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#C8962E]/20 pt-6 text-[11px] text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'Seluruh hak cipta dilindungi.'}
          </span>
          <span className="font-mono">
            {lang === 'en'
              ? 'Ministry Decree AHU-0007890.AH.01.01.TAHUN 2024'
              : 'SK Kemenkumham AHU-0007890.AH.01.01.TAHUN 2024'}
          </span>
        </div>
      </div>
    </footer>
  );
}
