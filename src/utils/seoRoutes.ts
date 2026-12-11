import type { Language } from '../context/LanguageContext';
import type { ServiceCategoryId } from '../data/services';
import type { AboutSection, MainPage } from '../types/navigation';

export interface RouteState {
  page: MainPage;
  aboutSection: AboutSection;
  focusedService: ServiceCategoryId | null;
}

const ABOUT_SLUG_ID: Record<AboutSection, string> = {
  profil: '/tentang-kami/profil-perusahaan',
  'visi-misi': '/tentang-kami/visi-misi',
  klien: '/tentang-kami/klien-kami',
};

const ABOUT_SLUG_EN: Record<AboutSection, string> = {
  profil: '/en/about/company-profile',
  'visi-misi': '/en/about/vision-mission',
  klien: '/en/about/clients',
};

const SERVICE_SLUG_ID: Record<ServiceCategoryId, string> = {
  sertifikasi: '/layanan/sertifikasi-re-sertifikasi',
  inspeksi: '/layanan/inspeksi-assessment',
  'welding-ndt': '/layanan/welding-inspector-ndt',
  'servis-installer': '/layanan/servis-installer',
  manpower: '/layanan/teknikal-manpower',
  konsultasi: '/layanan/konsultasi-teknis',
};

const SERVICE_SLUG_EN: Record<ServiceCategoryId, string> = {
  sertifikasi: '/en/services/certification-recertification',
  inspeksi: '/en/services/inspection-assessment',
  'welding-ndt': '/en/services/welding-inspector-ndt',
  'servis-installer': '/en/services/service-installer',
  manpower: '/en/services/technical-manpower',
  konsultasi: '/en/services/technical-consultation',
};

export function getRoutePath(state: RouteState, lang: Language): string {
  if (state.page === 'beranda') {
    return lang === 'en' ? '/en' : '/';
  }
  if (state.page === 'tentang') {
    return lang === 'en'
      ? ABOUT_SLUG_EN[state.aboutSection]
      : ABOUT_SLUG_ID[state.aboutSection];
  }
  if (state.page === 'layanan') {
    if (state.focusedService) {
      return lang === 'en'
        ? SERVICE_SLUG_EN[state.focusedService]
        : SERVICE_SLUG_ID[state.focusedService];
    }
    return lang === 'en' ? '/en/services' : '/layanan';
  }
  return lang === 'en' ? '/en/contact' : '/kontak';
}

export function parseRoutePath(pathname: string): {
  state: RouteState;
  explicitLang: Language | null;
} {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const isEn = normalized === '/en' || normalized.startsWith('/en/');
  const explicitLang: Language | null = isEn ? 'en' : normalized !== '/' ? 'id' : null;

  const clean = isEn ? normalized.slice(3) || '/' : normalized;

  if (clean === '/') {
    return {
      state: { page: 'beranda', aboutSection: 'profil', focusedService: null },
      explicitLang,
    };
  }

  if (
    clean === '/tentang-kami/visi-misi' ||
    clean === '/tentang/visi-misi' ||
    clean === '/about/vision-mission'
  ) {
    return {
      state: { page: 'tentang', aboutSection: 'visi-misi', focusedService: null },
      explicitLang,
    };
  }

  if (
    clean === '/tentang-kami/klien-kami' ||
    clean === '/tentang/klien' ||
    clean === '/about/clients'
  ) {
    return {
      state: { page: 'tentang', aboutSection: 'klien', focusedService: null },
      explicitLang,
    };
  }

  if (
    clean.startsWith('/tentang') ||
    clean.startsWith('/about')
  ) {
    return {
      state: { page: 'tentang', aboutSection: 'profil', focusedService: null },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/sertifikasi-re-sertifikasi' ||
    clean === '/layanan/sertifikasi' ||
    clean === '/services/certification-recertification'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'sertifikasi' },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/inspeksi-assessment' ||
    clean === '/layanan/inspeksi-assesment' ||
    clean === '/layanan/inspeksi-asessment' ||
    clean === '/layanan/inspeksi' ||
    clean === '/services/inspection-assessment'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'inspeksi' },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/welding-inspector-ndt' ||
    clean === '/layanan/welding-ndt' ||
    clean === '/services/welding-inspector-ndt'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'welding-ndt' },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/servis-installer' ||
    clean === '/services/service-installer'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'servis-installer' },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/teknikal-manpower' ||
    clean === '/layanan/manpower' ||
    clean === '/services/technical-manpower'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'manpower' },
      explicitLang,
    };
  }

  if (
    clean === '/layanan/konsultasi-teknis' ||
    clean === '/layanan/konsultasi' ||
    clean === '/services/technical-consultation'
  ) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: 'konsultasi' },
      explicitLang,
    };
  }

  if (clean.startsWith('/layanan') || clean.startsWith('/services')) {
    return {
      state: { page: 'layanan', aboutSection: 'profil', focusedService: null },
      explicitLang,
    };
  }

  if (clean === '/kontak' || clean === '/contact') {
    return {
      state: { page: 'kontak', aboutSection: 'profil', focusedService: null },
      explicitLang,
    };
  }

  return {
    state: { page: 'beranda', aboutSection: 'profil', focusedService: null },
    explicitLang: null,
  };
}
