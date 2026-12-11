import { ChangeEvent, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Compass, ImagePlus, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO, getCompanyContent } from '../data/company';
import { getServices, ServiceCategoryId } from '../data/services';
import { AboutSection, MainPage } from '../types/navigation';
import { HeroScene3D } from '../components/HeroScene3D';
import { HomePhotoSlot } from '../components/HomePhotoSlot';

interface HomeViewProps {
  isFloatingCta: boolean;
  onNavigate: (
    page: MainPage,
    options?: { aboutSection?: AboutSection; serviceId?: ServiceCategoryId | null }
  ) => void;
}

export function HomeView({ isFloatingCta, onNavigate }: HomeViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { disciplines, whatsappDefaultMessage } = getCompanyContent(lang);
  const services = getServices(lang);

  const heroSectionRef = useRef<HTMLElement>(null);
  const splitSectionRef = useRef<HTMLElement>(null);
  const [heroUploadedImage, setHeroUploadedImage] = useState<string | null>(null);
  const [heroStaticError, setHeroStaticError] = useState(false);

  const handleHeroImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setHeroUploadedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '20%']);
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '14%']);

  const { scrollYProgress: splitScroll } = useScroll({
    target: splitSectionRef,
    offset: ['start end', 'end start'],
  });
  const splitPhotoY = useTransform(splitScroll, [0, 1], [-26, 26]);

  const waHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  const heroServices = isEn
    ? [
        'Certification & Re-Certification',
        'Mechanical & Electrical Inspection & Assessment',
        'Welding Inspector & NDT',
        'Service & Maintenance',
        'Mechanical & Electrical Installation',
        'Technical & Manpower',
      ]
    : [
        'Sertifikasi & Re-Sertifikasi',
        'Inspeksi & Assessment Mekanikal & Elektrikal',
        'Welding Inspector & NDT',
        'Service & Maintenance',
        'Instalasi Mekanikal & Elektrikal',
        'Technical & Manpower',
      ];

  return (
    <div className="relative">
      {/* FIXED FULL-VIEWPORT 3D IMMERSIVE BACKGROUND ACROSS ENTIRE BERANDA */}
      <HeroScene3D />

      {/* FOREGROUND SCROLLING ARCHITECTURE */}
      <div className="relative z-10">
        {/* 1. OPEN 3D HERO STAGE */}
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden border-b border-[#C8962E]/35"
        >
          {/* Subtle Parallax Photo Layer blended cleanly into the 3D Space */}
          <motion.div
            style={{ y: heroBgY }}
            className="pointer-events-none absolute inset-0 -top-12 -bottom-12 opacity-22"
          >
            <HomePhotoSlot
              src="/images/home/hero-bg.jpg"
              alt={
                isEn
                  ? 'Industrial power generation and engineering infrastructure of PT. ENERGI LINTANG KALIMA (ELINK)'
                  : 'Fasilitas pembangkit energi dan infrastruktur industri PT. ENERGI LINTANG KALIMA (ELINK)'
              }
              recommendedSize="1920 x 1080 px"
              aspectLabel="16:9 Full-Bleed"
              loading="eager"
              decoding="async"
              fetchPriority="low"
              className="h-full w-full bg-transparent"
              imgClassName="h-full w-full object-cover"
              overlayClassName="absolute inset-0 bg-gradient-to-r from-[#07172E] via-[#07172E]/70 to-transparent"
            />
          </motion.div>

          {/* Hairline Metallic Gold Framing Perimeter */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 sm:inset-x-8 top-4 bottom-4 border border-[#C8962E]/20"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-12 pb-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Executive Copy sitting over open 3D stage */}
              <motion.div
                style={{ y: heroCopyY }}
                className="lg:col-span-6 space-y-6 rounded-lg border border-[#C8962E]/30 bg-[#07172E]/72 p-6 sm:p-9 shadow-[0_24px_70px_rgba(4,12,26,0.55)]"
              >
                <h1
                  className="font-display font-bold tracking-tight text-white leading-[1.08]"
                  style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
                >
                  {isEn ? 'Precision & ' : 'Presisi & '}
                  <span className="gold-gradient-text">
                    {isEn ? 'Reliability' : 'Keandalan'}
                  </span>
                </h1>

                <div className="space-y-3 text-base sm:text-[17px] leading-relaxed text-slate-200">
                  <p className="font-medium text-white">
                    {isEn
                      ? 'Your strategic partner for collaboration in engineering services :'
                      : 'Mitra strategis untuk berkolaborasi di bidang jasa :'}
                  </p>
                  <ul className="space-y-1.5 text-sm sm:text-base text-slate-200">
                    {heroServices.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-bold text-[#E5BE5E]">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Morphing Hero CTA + Secondary Action */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    animate={{
                      opacity: isFloatingCta ? 0.35 : 1,
                      scale: isFloatingCta ? 0.94 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2.5 rounded border border-[#F0CE75] gold-gradient-bg px-6 py-3.5 text-sm font-bold text-[#07172E] shadow-[0_10px_30px_rgba(200,150,46,0.28)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{isEn ? 'Free Consultation' : 'Konsultasi Gratis'}</span>
                  </motion.a>

                  <button
                    type="button"
                    onClick={() => onNavigate('layanan', { serviceId: null })}
                    className="inline-flex items-center gap-2 rounded border border-[#C8962E]/55 bg-[#0D2546]/90 px-6 py-3.5 text-sm font-semibold text-[#F0CE75] transition-colors hover:border-[#F0CE75] hover:bg-[#13325E] cursor-pointer whitespace-nowrap"
                  >
                    <span>{isEn ? 'Explore Services' : 'Lihat Layanan'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>

              {/* Right Column: Visual Showcase over 3D Stage */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full aspect-video rounded-lg border border-[#C8962E]/55 bg-[#07172E]/55 p-2 shadow-[0_20px_60px_rgba(4,12,26,0.45)]">
                  <span className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t border-l border-[#E5BE5E]" />
                  <span className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t border-r border-[#E5BE5E]" />
                  <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b border-l border-[#E5BE5E]" />
                  <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-3 w-3 border-b border-r border-[#E5BE5E]" />

                  {heroUploadedImage ? (
                    <div className="relative h-full w-full overflow-hidden rounded">
                      <img
                        src={heroUploadedImage}
                        alt="Pratinjau gambar utama PT. ENERGI LINTANG KALIMA"
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setHeroUploadedImage(null)}
                        aria-label="Hapus gambar yang diunggah"
                        className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded border border-[#C8962E]/70 bg-[#07172E]/90 text-[#F0CE75] hover:bg-[#0D2546] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : !heroStaticError ? (
                    <div className="relative h-full w-full overflow-hidden rounded">
                      <img
                        src="/images/home/elink6.jpeg"
                        alt={
                          isEn
                            ? 'Mechanical, electrical, and industrial project operations by PT. ENERGI LINTANG KALIMA (ELINK)'
                            : 'Operasional proyek mekanikal elektrikal dan konstruksi PT. ENERGI LINTANG KALIMA (ELINK)'
                        }
                        decoding="async"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroStaticError(true)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center rounded border border-dashed border-[#C8962E]/45 architectural-grid-dark bg-[#07172E]/40 p-6 text-center transition-colors hover:border-[#F0CE75] hover:bg-[#0D2546]/50">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleHeroImageUpload}
                        className="sr-only"
                      />
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546]/85 text-[#F0CE75]">
                        <ImagePlus className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-semibold text-white">
                        Placeholder Upload Gambar
                      </span>
                      <span className="mt-1.5 font-mono text-[11px] text-[#E5BE5E]">
                        /images/home/elink6.jpeg
                      </span>
                      <span className="mt-1 text-xs text-slate-300">
                        Klik untuk unggah pratinjau (16:9 · 1280 x 720 px)
                      </span>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* OPEN 3D BREATHING CORRIDOR */}
        <div className="h-14 sm:h-20" aria-hidden="true" />

        {/* 2. 50/50 ASYMMETRIC SPLIT EDITORIAL PANEL FLOATING OVER 3D WORLD */}
        <section
          ref={splitSectionRef}
          className="relative py-8 lg:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#C8962E]/50 bg-[#F6F8FB]/94 p-6 sm:p-10 lg:p-12 text-[#07172E] shadow-[0_30px_90px_rgba(4,12,26,0.55)]">
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left: Half-Page Split Photo Slot with Offset Gold Frame */}
                <div className="lg:col-span-6 flex">
                  <motion.div
                    style={{ y: splitPhotoY }}
                    className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[520px]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-3 -left-3 right-3 bottom-3 rounded border border-[#C8962E]"
                    />
                    <HomePhotoSlot
                      src="/images/home/elink2.jpeg"
                      alt={
                        isEn
                          ? 'K3 certification, technical inspection, and engineering consulting services by PT. ENERGI LINTANG KALIMA (ELINK)'
                          : 'Layanan sertifikasi K3, inspeksi teknik, dan konsultasi PT. ENERGI LINTANG KALIMA (ELINK)'
                      }
                      recommendedSize="1194 x 1600 px"
                      aspectLabel="3:4 Editorial Split"
                      loading="lazy"
                      decoding="async"
                      className="relative h-full w-full rounded border border-[#07172E]/15 shadow-xl"
                      imgClassName="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </div>

                {/* Right: Executive Intro Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 flex flex-col justify-center space-y-6"
                >
                  <div className="text-xs font-semibold tracking-wider text-[#B8841E]">
                    {isEn
                      ? 'Company Overview · PT. ENERGI LINTANG KALIMA'
                      : 'Profil Singkat Perusahaan · PT. ENERGI LINTANG KALIMA'}
                  </div>

                  <h2
                    className="font-display font-bold tracking-tight text-[#07172E] leading-[1.15]"
                    style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', textWrap: 'balance' }}
                  >
                    {isEn
                      ? 'Standardized and Integrated, from Consultation to Collaboration'
                      : 'Standarisasi dan Terintegrasi, dari Konsultasi hingga Berkolaborasi'}
                  </h2>

                  <p className="text-base leading-relaxed text-[#0D2546]/90">
                    {isEn
                      ? 'Based in Bekasi, West Java, ELINK serves as a comprehensive solution for strategic partnerships and collaboration across industrial, manufacturing, power generation, construction, warehousing, commercial buildings, and other sectors.'
                      : 'Berbasis di Bekasi Jawa Barat, ELINK hadir sebagai solusi menyeluruh untuk bekerjasama serta berkolaborasi di berbagai bidang usaha industri, manufaktur, pembangkit energi, konstruksi, pergudangan, gedung komersil dan lain - lain.'}
                  </p>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#C8962E]/35 py-4 text-sm font-medium text-[#0D2546]">
                    {disciplines.map((discipline) => (
                      <div key={discipline} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8962E] shrink-0" />
                        <span>{discipline}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('tentang', { aboutSection: 'profil' })}
                      className="inline-flex items-center gap-2 rounded bg-[#07172E] px-6 py-3 text-sm font-semibold text-[#F0CE75] border border-[#C8962E]/70 transition-colors hover:bg-[#0D2546] cursor-pointer whitespace-nowrap"
                    >
                      <span>{isEn ? 'Read Profile & Legalities' : 'Baca Profil & Legalitas'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('tentang', { aboutSection: 'visi-misi' })}
                      className="text-sm font-semibold text-[#0D2546] underline decoration-[#C8962E] underline-offset-4 hover:text-[#B8841E] cursor-pointer whitespace-nowrap"
                    >
                      {isEn ? 'Company Vision & Mission' : 'Visi & Misi Perusahaan'}
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* OPEN 3D BREATHING CORRIDOR */}
        <div className="h-16 sm:h-24" aria-hidden="true" />

        {/* 3. HIGH-LEVEL 6 SERVICE PILLARS OVERVIEW FLOATING OVER 3D SCENE */}
        <section className="relative py-10 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#C8962E]/45 bg-[#FFFFFF]/93 p-6 sm:p-10 lg:p-12 text-[#07172E] shadow-[0_30px_90px_rgba(4,12,26,0.55)]">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#B8841E]">
                    {isEn ? 'Service Pillars Overview' : 'Ringkasan Pilar Layanan'}
                  </div>
                  <h2
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#07172E]"
                    style={{ textWrap: 'balance' }}
                  >
                    {isEn ? 'Our Six Core Services' : 'Enam Layanan Utama Kami'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan', { serviceId: null })}
                  className="inline-flex items-center gap-2 self-start rounded border border-[#07172E] bg-[#07172E] px-5 py-2.5 text-sm font-semibold text-[#F0CE75] transition-colors hover:bg-[#0D2546] cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isEn ? 'Open Full Service Catalog' : 'Buka Katalog Lengkap Layanan'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, idx) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col justify-between rounded-lg border border-[#C8962E]/45 bg-[#07172E] p-6 text-white transition-all duration-200 hover:border-[#F0CE75] hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#C8962E]/25 pb-3">
                        <span className="font-mono text-xs font-semibold text-[#E5BE5E] tabular-nums">
                          {service.index}
                        </span>
                        <Compass className="h-4 w-4 text-[#C8962E] transition-transform duration-200 group-hover:rotate-45" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {service.shortSummary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#C8962E]/20">
                      <button
                        type="button"
                        onClick={() => onNavigate('layanan', { serviceId: service.id })}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#F0CE75] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>
                          {isEn ? 'View Scope in Services' : 'Lihat Ruang Lingkup di Layanan'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. EXECUTIVE CONVERSION BAND OVER 3D FINALE */}
        <section className="relative py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#C8962E]/65 bg-[#0D2546]/90 p-6 sm:p-10 shadow-[0_24px_80px_rgba(4,12,26,0.65)]">
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="relative h-full min-h-[240px] aspect-[3/2] lg:aspect-auto overflow-hidden rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-1.5 shadow-xl">
                    <img
                      src="/images/home/elink7.jpeg"
                      alt={
                        isEn
                          ? 'Welding inspection and Non-Destructive Testing (NDT) by PT. ENERGI LINTANG KALIMA (ELINK)'
                          : 'Tim inspeksi pengelasan dan pengujian Non-Destructive Testing (NDT) PT. ENERGI LINTANG KALIMA (ELINK)'
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded object-cover object-center"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-5 lg:pl-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded border border-[#C8962E]/60 bg-[#07172E] text-[#F0CE75]">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h2
                    className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {isEn
                      ? 'We Are Ready to Safeguard Reliability & Partner with Your Business'
                      : 'Kami Siap Menjaga Keandalan & Menjadi Partner dari Usaha Anda'}
                  </h2>
                  <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
                    {isEn
                      ? 'Discuss your requirements to achieve the optimal engineering solution with our team at PT. ENERGI LINTANG KALIMA (ELINK).'
                      : 'Diskusikan untuk mendapatkan solusi yang terbaik bersama tim kami PT. ENERGI LINTANG KALIMA (ELINK)'}
                  </p>
                  <div className="pt-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded border border-[#F0CE75] gold-gradient-bg px-6 py-3.5 text-sm font-bold text-[#07172E] transition-transform hover:brightness-105 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {isEn
                          ? 'Free Consultation via WhatsApp'
                          : 'Konsultasi Gratis via WhatsApp'}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
