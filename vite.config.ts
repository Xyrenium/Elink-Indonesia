import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'prerender-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
          const siteOrigin = (
            process.env.SITE_URL ||
            process.env.APP_URL ||
            'https://elinkindonesia.com'
          ).replace(/\/$/, '');

          const routes: Array<{
            route: string;
            altId: string;
            altEn: string;
            lang: 'id' | 'en';
            title: string;
            description: string;
            ogImage: string;
          }> = [
            {
              route: '/en',
              altId: '/',
              altEn: '/en',
              lang: 'en',
              title: 'PT. ENERGI LINTANG KALIMA (ELINK) | Engineering & K3',
              description:
                'Strategic partner for K3/SIA/SILO certification, M/E inspection, welding & NDT, genset/PLTS installation, and certified manpower in Indonesia.',
              ogImage: '/images/home/elink6.jpeg',
            },
            {
              route: '/tentang-kami/profil-perusahaan',
              altId: '/tentang-kami/profil-perusahaan',
              altEn: '/en/about/company-profile',
              lang: 'id',
              title: 'Profil & Legalitas Perusahaan | PT. ENERGI LINTANG KALIMA',
              description:
                'Profil lengkap serta legalitas resmi SK Kemenkumham, NIB, NPWP, dan SPPKP PT. ENERGI LINTANG KALIMA (ELINK) berbasis di Bekasi, Jawa Barat.',
              ogImage: '/images/home/elink5.jpeg',
            },
            {
              route: '/en/about/company-profile',
              altId: '/tentang-kami/profil-perusahaan',
              altEn: '/en/about/company-profile',
              lang: 'en',
              title: 'Company Profile & Legalities | PT. ENERGI LINTANG KALIMA',
              description:
                'Official company profile, NIB, Kemenkumham decree, NPWP, and SPPKP tax compliance of PT. ENERGI LINTANG KALIMA (ELINK) in Bekasi, Indonesia.',
              ogImage: '/images/home/elink5.jpeg',
            },
            {
              route: '/tentang-kami/visi-misi',
              altId: '/tentang-kami/visi-misi',
              altEn: '/en/about/vision-mission',
              lang: 'id',
              title: 'Visi, Misi & Budaya 3S | PT. ENERGI LINTANG KALIMA',
              description:
                'Pelajari visi, misi, serta penerapan budaya keselamatan 3S PT. ENERGI LINTANG KALIMA (ELINK) untuk keandalan proyek mekanikal, elektrikal & K3.',
              ogImage: '/images/home/elink9.jpeg',
            },
            {
              route: '/en/about/vision-mission',
              altId: '/tentang-kami/visi-misi',
              altEn: '/en/about/vision-mission',
              lang: 'en',
              title: 'Vision, Mission & 3S Culture | PT. ENERGI LINTANG KALIMA',
              description:
                'Discover ELINK vision, mission, and 3S workplace safety culture delivering punctual industrial engineering, inspection, and certification services.',
              ogImage: '/images/home/elink9.jpeg',
            },
            {
              route: '/tentang-kami/klien-kami',
              altId: '/tentang-kami/klien-kami',
              altEn: '/en/about/clients',
              lang: 'id',
              title: 'Klien & Mitra Korporasi | PT. ENERGI LINTANG KALIMA',
              description:
                'Daftar mitra korporasi dan perusahaan industri yang memercayakan sertifikasi K3, inspeksi mekanikal elektrikal, dan NDT kepada ELINK.',
              ogImage: '/images/home/elink5.jpeg',
            },
            {
              route: '/en/about/clients',
              altId: '/tentang-kami/klien-kami',
              altEn: '/en/about/clients',
              lang: 'en',
              title: 'Corporate Clients & Partners | PT. ENERGI LINTANG KALIMA',
              description:
                'Explore corporate clients and industrial partners trusting PT. ENERGI LINTANG KALIMA (ELINK) for certification, NDT, and M/E services.',
              ogImage: '/images/home/elink5.jpeg',
            },
            {
              route: '/layanan',
              altId: '/layanan',
              altEn: '/en/services',
              lang: 'id',
              title: 'Katalog Layanan K3, NDT & Mekanikal Elektrikal | ELINK',
              description:
                '6 layanan unggulan ELINK: Sertifikasi K3/SIA/SILO/SLO/SLF, Inspeksi Mekanikal Elektrikal, Welding Inspector & NDT, Instalasi Genset/PLTS & Manpower.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services',
              altId: '/layanan',
              altEn: '/en/services',
              lang: 'en',
              title: 'Engineering, Certification & NDT Services | ELINK',
              description:
                'Six core industrial services: K3/SIA/SILO certification, M/E inspection, Welding Inspector & NDT, genset/PLTS installation, manpower & free consultation.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/sertifikasi-re-sertifikasi',
              altId: '/layanan/sertifikasi-re-sertifikasi',
              altEn: '/en/services/certification-recertification',
              lang: 'id',
              title: 'Sertifikasi & Re-Sertifikasi | ELINK Indonesia',
              description:
                'Pengurusan perizinan K3, SIA/SILO, SIO, SLO, SLF, dan RKK/SKK Damkar resmi dan bersertifikat oleh PT. ENERGI LINTANG KALIMA (ELINK).',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/certification-recertification',
              altId: '/layanan/sertifikasi-re-sertifikasi',
              altEn: '/en/services/certification-recertification',
              lang: 'en',
              title: 'Certification & Re-Certification | ELINK Engineering',
              description:
                'Licensing and regulatory certification handling (K3, SIA/SILO, SIO, SLO, SLF, RKK/SKK) by PT. ENERGI LINTANG KALIMA (ELINK).',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/inspeksi-assessment',
              altId: '/layanan/inspeksi-assessment',
              altEn: '/en/services/inspection-assessment',
              lang: 'id',
              title: 'Inspeksi & Assessment | ELINK Indonesia',
              description:
                'Pemeriksaan visual, pengukuran terkalibrasi, uji fungsi dan uji pembebanan mekanikal elektrikal oleh PT. ENERGI LINTANG KALIMA (ELINK).',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/inspection-assessment',
              altId: '/layanan/inspeksi-assessment',
              altEn: '/en/services/inspection-assessment',
              lang: 'en',
              title: 'Inspection & Assessment | ELINK Engineering',
              description:
                'Visual examination, calibrated measurement, functional and load testing for mechanical and electrical systems by ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/welding-inspector-ndt',
              altId: '/layanan/welding-inspector-ndt',
              altEn: '/en/services/welding-inspector-ndt',
              lang: 'id',
              title: 'Welding Inspector & NDT | ELINK Indonesia',
              description:
                'Pengawasan pengelasan dan pengujian Non-Destructive Testing (VT, MT, PT, UT, RT/RI) oleh inspector ASNT Level II dari ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/welding-inspector-ndt',
              altId: '/layanan/welding-inspector-ndt',
              altEn: '/en/services/welding-inspector-ndt',
              lang: 'en',
              title: 'Welding Inspector & NDT | ELINK Engineering',
              description:
                'Certified welding supervision and Non-Destructive Testing (VT, MT, PT, UT, RT/RI) by ASNT Level II inspectors from ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/servis-installer',
              altId: '/layanan/servis-installer',
              altEn: '/en/services/service-installer',
              lang: 'id',
              title: 'Servis & Installer Mekanikal - Elektrikal | ELINK Indonesia',
              description:
                'Instalasi, retrofit, commissioning & perawatan genset, hydrant, PLTS, trafo, cubical 20 kV, panel listrik, penyalur petir & MCFA oleh ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/service-installer',
              altId: '/layanan/servis-installer',
              altEn: '/en/services/service-installer',
              lang: 'en',
              title: 'Service & Installer Mechanical - Electrical | ELINK Engineering',
              description:
                'Installation, retrofit, commissioning & maintenance for genset, hydrant, solar PV, transformer, cubicle, panels, lightning & MCFA by ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/teknikal-manpower',
              altId: '/layanan/teknikal-manpower',
              altEn: '/en/services/technical-manpower',
              lang: 'id',
              title: 'Teknikal & Manpower | ELINK Indonesia',
              description:
                'Penyediaan dan pengurusan SIO / lisensi operator serta tenaga ahli teknik industri bersertifikat resmi Kemnaker RI oleh ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/technical-manpower',
              altId: '/layanan/teknikal-manpower',
              altEn: '/en/services/technical-manpower',
              lang: 'en',
              title: 'Technical & Manpower | ELINK Engineering',
              description:
                'Provision and official Kemnaker certification licensing for industrial operators (SIO) and certified technical specialists by ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/layanan/konsultasi-teknis',
              altId: '/layanan/konsultasi-teknis',
              altEn: '/en/services/technical-consultation',
              lang: 'id',
              title: 'Konsultasi Teknis Gratis | ELINK Indonesia',
              description:
                'Sesi konsultasi gratis perencanaan, troubleshooting, NDT, mekanikal elektrikal, dan kepatuhan regulasi K3 bersama tim ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/en/services/technical-consultation',
              altId: '/layanan/konsultasi-teknis',
              altEn: '/en/services/technical-consultation',
              lang: 'en',
              title: 'Technical Consultation | ELINK Engineering',
              description:
                'Complimentary technical consultation for mechanical, electrical, NDT, and regulatory K3 compliance planning by ELINK.',
              ogImage: '/images/home/elink8.jpeg',
            },
            {
              route: '/kontak',
              altId: '/kontak',
              altEn: '/en/contact',
              lang: 'id',
              title: 'Kontak, Survei Lapangan & Quotation | ELINK Bekasi',
              description:
                'Hubungi PT. ENERGI LINTANG KALIMA (ELINK) Bekasi melalui WhatsApp atau email untuk konsultasi gratis, survei lapangan, dan penawaran resmi.',
              ogImage: '/images/home/elink4.jpeg',
            },
            {
              route: '/en/contact',
              altId: '/kontak',
              altEn: '/en/contact',
              lang: 'en',
              title: 'Contact, Site Survey & Quotation | ELINK Bekasi',
              description:
                'Contact PT. ENERGI LINTANG KALIMA (ELINK) in Bekasi for technical consultation, site survey scheduling, and official quotations via WhatsApp or email.',
              ogImage: '/images/home/elink4.jpeg',
            },
          ];

          const escapeHtml = (value: string) =>
            value
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');

          for (const item of routes) {
            const canonicalUrl = `${siteOrigin}${item.route}`;
            const altIdUrl = `${siteOrigin}${item.altId}`;
            const altEnUrl = `${siteOrigin}${item.altEn}`;
            const ogImgUrl = `${siteOrigin}${item.ogImage}`;
            const safeTitle = escapeHtml(item.title);
            const safeDesc = escapeHtml(item.description);

            let html = baseHtml
              .replace(/<html lang="[^"]*">/, `<html lang="${item.lang}">`)
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:locale" content="${item.lang === 'en' ? 'en_US' : 'id_ID'}" />`
              )
              .replace(
                /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:image" content="${ogImgUrl}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:image" content="${ogImgUrl}" />`
              );

            const extraLinks = [
              `<link rel="canonical" href="${canonicalUrl}" />`,
              `<link rel="alternate" hreflang="id" href="${altIdUrl}" />`,
              `<link rel="alternate" hreflang="en" href="${altEnUrl}" />`,
              `<link rel="alternate" hreflang="x-default" href="${altIdUrl}" />`,
              `<meta property="og:url" content="${canonicalUrl}" />`,
            ].join('\n    ');

            html = html.replace('</head>', `    ${extraLinks}\n  </head>`);

            const relDir = item.route.replace(/^\/+/, '');
            const targetDir = path.join(distDir, relDir);
            fs.mkdirSync(targetDir, {recursive: true});
            fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
