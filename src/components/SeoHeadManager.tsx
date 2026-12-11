import { useEffect } from 'react';
import { Language, useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO, getCompanyContent } from '../data/company';
import { getServices, ServiceCategoryId } from '../data/services';
import { AboutSection, MainPage } from '../types/navigation';
import { getRoutePath } from '../utils/seoRoutes';

interface SeoHeadManagerProps {
  activePage: MainPage;
  aboutSection: AboutSection;
  focusedService: ServiceCategoryId | null;
}

interface SeoMetadata {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogImageAlt: string;
  breadcrumbName: string;
  parentBreadcrumbName?: string;
  parentBreadcrumbPath?: string;
}

function getSeoMetadata(
  page: MainPage,
  aboutSection: AboutSection,
  focusedService: ServiceCategoryId | null,
  lang: Language
): SeoMetadata {
  const services = getServices(lang);
  const activeService = focusedService
    ? services.find((item) => item.id === focusedService) ?? null
    : null;

  if (lang === 'en') {
    if (page === 'tentang') {
      if (aboutSection === 'visi-misi') {
        return {
          title: 'Vision, Mission & 3S Culture | PT. ENERGI LINTANG KALIMA',
          description:
            'Discover ELINK vision, mission, and 3S workplace safety culture delivering punctual industrial engineering, inspection, and certification services.',
          keywords:
            'ELINK vision mission, 3S safety culture, PT Energi Lintang Kalima, industrial engineering Bekasi, workplace safety Indonesia',
          ogImage: '/images/home/elink9.jpeg',
          ogImageAlt: 'Construction operations and 3S safety commitment at PT. ENERGI LINTANG KALIMA',
          breadcrumbName: 'Vision & Mission',
          parentBreadcrumbName: 'About Us',
          parentBreadcrumbPath: '/en/about/company-profile',
        };
      }
      if (aboutSection === 'klien') {
        return {
          title: 'Corporate Clients & Partners | PT. ENERGI LINTANG KALIMA',
          description:
            'Explore corporate clients and industrial partners trusting PT. ENERGI LINTANG KALIMA (ELINK) for certification, NDT, and M/E services.',
          keywords:
            'ELINK clients, corporate partners, industrial engineering clients Indonesia, PT Energi Lintang Kalima portfolio',
          ogImage: '/images/home/elink5.jpeg',
          ogImageAlt: 'PT. ENERGI LINTANG KALIMA corporate engineering partners',
          breadcrumbName: 'Our Clients',
          parentBreadcrumbName: 'About Us',
          parentBreadcrumbPath: '/en/about/company-profile',
        };
      }
      return {
        title: 'Company Profile & Legalities | PT. ENERGI LINTANG KALIMA',
        description:
          'Official company profile, NIB, Kemenkumham decree, NPWP, and SPPKP tax compliance of PT. ENERGI LINTANG KALIMA (ELINK) in Bekasi, Indonesia.',
        keywords:
          'PT Energi Lintang Kalima profile, ELINK legalities, NIB, SK Kemenkumham, industrial contractor Bekasi',
        ogImage: '/images/home/elink5.jpeg',
        ogImageAlt: 'Management and certified engineering team at PT. ENERGI LINTANG KALIMA (ELINK)',
        breadcrumbName: 'Company Profile',
        parentBreadcrumbName: 'About Us',
        parentBreadcrumbPath: '/en/about/company-profile',
      };
    }

    if (page === 'layanan') {
      if (activeService) {
        return {
          title: `${activeService.title} | ELINK Engineering`,
          description: `${activeService.shortSummary} Certified services by PT. ENERGI LINTANG KALIMA (ELINK) across Bekasi & Indonesia.`,
          keywords: `${activeService.title}, ${activeService.highlights.join(', ')}, PT Energi Lintang Kalima, ELINK, Bekasi, Indonesia`,
          ogImage: '/images/home/elink8.jpeg',
          ogImageAlt: `${activeService.title} by PT. ENERGI LINTANG KALIMA (ELINK)`,
          breadcrumbName: activeService.title,
          parentBreadcrumbName: 'Services',
          parentBreadcrumbPath: '/en/services',
        };
      }
      return {
        title: 'Engineering, Certification & NDT Services | ELINK',
        description:
          'Six core industrial services: K3/SIA/SILO certification, M/E inspection, Welding Inspector & NDT, genset/PLTS installation, manpower & free consultation.',
        keywords:
          'K3 certification Indonesia, SIA SILO SIO SLO SLF, mechanical electrical inspection, welding inspector NDT, genset PLTS installation, ELINK',
        ogImage: '/images/home/elink8.jpeg',
        ogImageAlt: 'Welding inspection and NDT services by PT. ENERGI LINTANG KALIMA (ELINK)',
        breadcrumbName: 'Services',
      };
    }

    if (page === 'kontak') {
      return {
        title: 'Contact, Site Survey & Quotation | ELINK Bekasi',
        description:
          'Contact PT. ENERGI LINTANG KALIMA (ELINK) in Bekasi for technical consultation, site survey scheduling, and official quotations via WhatsApp or email.',
        keywords:
          'contact PT Energi Lintang Kalima, ELINK Bekasi address, industrial inspection quotation, WhatsApp ELINK Indonesia',
        ogImage: '/images/home/elink4.jpeg',
        ogImageAlt: 'Heavy equipment field inspection by PT. ENERGI LINTANG KALIMA (ELINK)',
        breadcrumbName: 'Contact Us',
      };
    }

    return {
      title: 'PT. ENERGI LINTANG KALIMA (ELINK) | Engineering & K3',
      description:
        'Strategic partner for K3/SIA/SILO certification, M/E inspection, welding & NDT, genset/PLTS installation, and certified manpower in Indonesia.',
      keywords:
        'PT Energi Lintang Kalima, ELINK Indonesia, K3 certification, SIA SILO SIO SLO SLF, welding inspector NDT, mechanical electrical Bekasi',
      ogImage: '/images/home/elink6.jpeg',
      ogImageAlt: 'Industrial engineering operations by PT. ENERGI LINTANG KALIMA (ELINK)',
      breadcrumbName: 'Home',
    };
  }

  // Indonesian ('id')
  if (page === 'tentang') {
    if (aboutSection === 'visi-misi') {
      return {
        title: 'Visi, Misi & Budaya 3S | PT. ENERGI LINTANG KALIMA',
        description:
          'Pelajari visi, misi, serta penerapan budaya keselamatan 3S PT. ENERGI LINTANG KALIMA (ELINK) untuk keandalan proyek mekanikal, elektrikal & K3.',
        keywords:
          'visi misi ELINK, budaya 3S K3, PT Energi Lintang Kalima, jasa teknik industri Bekasi',
        ogImage: '/images/home/elink9.jpeg',
        ogImageAlt: 'Operasional proyek dan komitmen keselamatan 3S PT. ENERGI LINTANG KALIMA (ELINK)',
        breadcrumbName: 'Visi Misi',
        parentBreadcrumbName: 'Tentang Kami',
        parentBreadcrumbPath: '/tentang-kami/profil-perusahaan',
      };
    }
    if (aboutSection === 'klien') {
      return {
        title: 'Klien & Mitra Korporasi | PT. ENERGI LINTANG KALIMA',
        description:
          'Daftar mitra korporasi dan perusahaan industri yang memercayakan sertifikasi K3, inspeksi mekanikal elektrikal, dan NDT kepada ELINK.',
        keywords:
          'klien ELINK, mitra industri PT Energi Lintang Kalima, portofolio jasa inspeksi K3 NDT',
        ogImage: '/images/home/elink5.jpeg',
        ogImageAlt: 'Mitra perusahaan dan klien PT. ENERGI LINTANG KALIMA (ELINK)',
        breadcrumbName: 'Klien Kami',
        parentBreadcrumbName: 'Tentang Kami',
        parentBreadcrumbPath: '/tentang-kami/profil-perusahaan',
      };
    }
    return {
      title: 'Profil & Legalitas Perusahaan | PT. ENERGI LINTANG KALIMA',
      description:
        'Profil lengkap serta legalitas resmi SK Kemenkumham, NIB, NPWP, dan SPPKP PT. ENERGI LINTANG KALIMA (ELINK) berbasis di Bekasi, Jawa Barat.',
      keywords:
        'profil PT Energi Lintang Kalima, legalitas ELINK, NIB SK Kemenkumham SPPKP, jasa teknik Bekasi',
      ogImage: '/images/home/elink5.jpeg',
      ogImageAlt: 'Tim manajemen dan engineer PT. ENERGI LINTANG KALIMA (ELINK)',
      breadcrumbName: 'Profil Perusahaan',
      parentBreadcrumbName: 'Tentang Kami',
      parentBreadcrumbPath: '/tentang-kami/profil-perusahaan',
    };
  }

  if (page === 'layanan') {
    if (activeService) {
      return {
        title: `${activeService.title} | ELINK Indonesia`,
        description: `${activeService.shortSummary} Layanan resmi dan bersertifikat oleh PT. ENERGI LINTANG KALIMA (ELINK) untuk industri di Bekasi & Indonesia.`,
        keywords: `jasa ${activeService.title}, ${activeService.highlights.join(', ')}, PT Energi Lintang Kalima, ELINK Bekasi, Cikarang, Karawang`,
        ogImage: '/images/home/elink8.jpeg',
        ogImageAlt: `Layanan ${activeService.title} PT. ENERGI LINTANG KALIMA (ELINK)`,
        breadcrumbName: activeService.title,
        parentBreadcrumbName: 'Layanan',
        parentBreadcrumbPath: '/layanan',
      };
    }
    return {
      title: 'Katalog Layanan K3, NDT & Mekanikal Elektrikal | ELINK',
      description:
        '6 layanan unggulan ELINK: Sertifikasi K3/SIA/SILO/SLO/SLF, Inspeksi Mekanikal Elektrikal, Welding Inspector & NDT, Instalasi Genset/PLTS & Manpower.',
      keywords:
        'jasa sertifikasi K3, SIA SILO SIO SLO SLF, inspeksi mekanikal elektrikal, welding inspector NDT, servis instalasi genset PLTS trafo, ELINK',
      ogImage: '/images/home/elink8.jpeg',
      ogImageAlt: 'Inspeksi pengelasan dan pengujian NDT PT. ENERGI LINTANG KALIMA (ELINK)',
      breadcrumbName: 'Layanan',
    };
  }

  if (page === 'kontak') {
    return {
      title: 'Kontak, Survei Lapangan & Quotation | ELINK Bekasi',
      description:
        'Hubungi PT. ENERGI LINTANG KALIMA (ELINK) Bekasi melalui WhatsApp atau email untuk konsultasi gratis, survei lapangan, dan penawaran resmi.',
      keywords:
        'kontak PT Energi Lintang Kalima, alamat ELINK Bekasi, penawaran sertifikasi K3 NDT, WhatsApp ELINK',
      ogImage: '/images/home/elink4.jpeg',
      ogImageAlt: 'Inspeksi alat berat oleh tim engineer PT. ENERGI LINTANG KALIMA (ELINK)',
      breadcrumbName: 'Hubungi Kami',
    };
  }

  return {
    title: 'PT. ENERGI LINTANG KALIMA (ELINK) | Sertifikasi & NDT',
    description:
      'Jasa sertifikasi K3, SIA/SILO, inspeksi mekanikal elektrikal, welding inspector & NDT, instalasi & manpower industri oleh ELINK di Bekasi & Indonesia.',
    keywords:
      'PT Energi Lintang Kalima, ELINK, jasa sertifikasi K3, SIA SILO SIO SLO SLF, inspeksi mekanikal elektrikal, welding inspector NDT, Bekasi',
    ogImage: '/images/home/elink6.jpeg',
    ogImageAlt: 'Operasional proyek dan konstruksi PT. ENERGI LINTANG KALIMA (ELINK)',
    breadcrumbName: 'Beranda',
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHeadManager({
  activePage,
  aboutSection,
  focusedService,
}: SeoHeadManagerProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const origin = window.location.origin;
    const state = { page: activePage, aboutSection, focusedService };
    const idPath = getRoutePath(state, 'id');
    const enPath = getRoutePath(state, 'en');
    const currentPath = lang === 'en' ? enPath : idPath;

    const canonicalUrl = `${origin}${currentPath}`;
    const idUrl = `${origin}${idPath}`;
    const enUrl = `${origin}${enPath}`;

    const meta = getSeoMetadata(activePage, aboutSection, focusedService, lang);
    const ogImageUrl = `${origin}${meta.ogImage}`;

    document.documentElement.lang = lang;
    document.title = meta.title;

    setMetaTag('name', 'description', meta.description);
    setMetaTag('name', 'keywords', meta.keywords);
    setMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    setLinkTag('canonical', canonicalUrl);
    setLinkTag('alternate', idUrl, 'id');
    setLinkTag('alternate', enUrl, 'en');
    setLinkTag('alternate', idUrl, 'x-default');

    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', `${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`);
    setMetaTag('property', 'og:locale', lang === 'en' ? 'en_US' : 'id_ID');
    setMetaTag('property', 'og:locale:alternate', lang === 'en' ? 'id_ID' : 'en_US');
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('property', 'og:image:alt', meta.ogImageAlt);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', ogImageUrl);
    setMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

    // Structured Data (Schema.org JSON-LD)
    const services = getServices(lang);
    const { address } = getCompanyContent(lang);
    const activeService = focusedService
      ? services.find((item) => item.id === focusedService) ?? null
      : null;

    const breadcrumbItems: Array<{
      '@type': 'ListItem';
      position: number;
      name: string;
      item: string;
    }> = [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'en' ? 'Home' : 'Beranda',
        item: lang === 'en' ? `${origin}/en` : `${origin}/`,
      },
    ];

    if (activePage !== 'beranda') {
      if (meta.parentBreadcrumbName && meta.parentBreadcrumbPath) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: meta.parentBreadcrumbName,
          item: `${origin}${meta.parentBreadcrumbPath}`,
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: meta.breadcrumbName,
          item: canonicalUrl,
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName,
          item: canonicalUrl,
        });
      }
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${origin}/#organization`,
        name: `${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`,
        legalName: COMPANY_INFO.name,
        alternateName: COMPANY_INFO.shortName,
        url: origin,
        logo: `${origin}/elinklogo.png`,
        image: `${origin}/images/home/elink6.jpeg`,
        telephone: '+62-852-1188-3818',
        email: COMPANY_INFO.email,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'VMG 3 Blok SO5 No. 6',
          addressLocality: 'Bekasi',
          addressRegion: 'Jawa Barat',
          postalCode: '17610',
          addressCountry: 'ID',
        },
        areaServed: [
          { '@type': 'City', name: 'Bekasi' },
          { '@type': 'City', name: 'Cikarang' },
          { '@type': 'City', name: 'Karawang' },
          { '@type': 'AdministrativeArea', name: 'Jabodetabek' },
          { '@type': 'Country', name: 'Indonesia' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+62-852-1188-3818',
          email: COMPANY_INFO.email,
          contactType: 'customer service',
          availableLanguage: ['Indonesian', 'English'],
          areaServed: 'ID',
        },
        taxID: '04.604.721.3-435.000',
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'NIB',
            value: '2901240072263',
          },
          {
            '@type': 'PropertyValue',
            name: 'SK Kemenkumham',
            value: 'AHU-0007890.AH.01.01.TAHUN 2024',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'en' ? 'ELINK Engineering Services' : 'Katalog Layanan Teknik ELINK',
          itemListElement: services.map((service, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.shortSummary,
              url: `${origin}${getRoutePath(
                { page: 'layanan', aboutSection: 'profil', focusedService: service.id },
                lang
              )}`,
              provider: { '@id': `${origin}/#organization` },
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: `${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`,
        description: meta.description,
        inLanguage: ['id-ID', 'en-US'],
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: lang === 'en' ? 'en-US' : 'id-ID',
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
        },
      },
    ];

    if (activeService) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        serviceType: activeService.title,
        name: activeService.title,
        description: activeService.description,
        provider: { '@id': `${origin}/#organization` },
        areaServed: {
          '@type': 'Country',
          name: 'Indonesia',
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: canonicalUrl,
          servicePhone: '+62-852-1188-3818',
          serviceLocation: {
            '@type': 'Place',
            name: COMPANY_INFO.name,
            address: address,
          },
        },
      });
    }

    const jsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    let script = document.getElementById('elink-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'elink-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLdPayload);
  }, [activePage, aboutSection, focusedService, lang]);

  return null;
}
