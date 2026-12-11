import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Building2, CheckCircle2, FileText, ShieldCheck, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CLIENT_LOGOS } from '../data/clients';
import { COMPANY_INFO, getCompanyContent } from '../data/company';
import { AboutSection } from '../types/navigation';

interface AboutViewProps {
  activeSection: AboutSection;
  onSelectSection: (section: AboutSection) => void;
}

function ClientLogoTile({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);

  return (
    <div className="group relative flex h-28 sm:h-32 items-center justify-center rounded-lg border border-[#C8962E]/45 bg-white p-5 shadow-sm transition-all duration-200 hover:border-[#C8962E] hover:shadow-[0_10px_28px_rgba(7,23,46,0.12)]">
      {!missing ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setMissing(true)}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <svg
          viewBox="0 0 120 48"
          className="h-10 w-24 text-[#0D2546]/25 transition-colors group-hover:text-[#C8962E]/60"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="112"
            height="40"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <polygon points="60,12 72,24 60,36 48,24" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="24" r="3" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

export function AboutView({ activeSection, onSelectSection }: AboutViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { disciplines, legalRecords, visionPoints, missionPoints } = getCompanyContent(lang);

  const tabs: { id: AboutSection; label: string }[] = [
    { id: 'profil', label: isEn ? 'Company Profile' : 'Profil Perusahaan' },
    { id: 'visi-misi', label: isEn ? 'Vision & Mission' : 'Visi Misi' },
    { id: 'klien', label: isEn ? 'Our Clients' : 'Klien Kami' },
  ];

  return (
    <div className="min-h-[calc(100vh-5rem)]">
      {/* Dark Blue Sub-Header Banner */}
      <section className="relative bg-[#07172E] border-b border-[#C8962E]/40 py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 architectural-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-[#E5BE5E]">
            {isEn ? 'About Us' : 'Tentang Perusahaan'} · {COMPANY_INFO.name}
          </div>
          <h1
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white"
            style={{ textWrap: 'balance' }}
          >
            {isEn
              ? 'Integrity, Compliance & Trust'
              : 'Integritas, Kepatuhan & Kepercayaan'}
          </h1>

          {/* Interactive Submenu Tabs */}
          <div className="mt-8 inline-flex flex-wrap gap-2 rounded-lg border border-[#C8962E]/35 bg-[#0D2546] p-1.5">
            {tabs.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectSection(tab.id)}
                  className={`rounded px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'gold-gradient-bg text-[#07172E]'
                      : 'text-slate-200 hover:bg-[#13325E] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1. PROFIL PERUSAHAAN */}
      {activeSection === 'profil' && (
        <motion.section
          key="profil"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-[#F6F8FB] py-14 lg:py-20 text-[#07172E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Executive Profile Grid */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-6 rounded-lg border border-[#C8962E]/40 bg-white p-7 sm:p-10 shadow-sm">
                <div className="flex items-center gap-3 text-[#B8841E]">
                  <Building2 className="h-5 w-5" />
                  <span className="text-xs font-bold tracking-wider">
                    {isEn ? 'Executive Company Profile' : 'Profil Eksekutif Perusahaan'}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#07172E]">
                  {COMPANY_INFO.name} ({COMPANY_INFO.shortName})
                </h2>

                <div className="relative overflow-hidden rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-1.5 shadow-md">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded">
                    <img
                      src="/images/home/elink5.jpeg"
                      alt={
                        isEn
                          ? 'Management and certified engineering specialists of PT. ENERGI LINTANG KALIMA (ELINK) in Bekasi'
                          : 'Tim manajemen dan tenaga ahli bersertifikat PT. ENERGI LINTANG KALIMA (ELINK) di Bekasi'
                      }
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <p className="text-base leading-relaxed text-[#0D2546]/90">
                  {isEn
                    ? 'PT. ENERGI LINTANG KALIMA (ELINK) is a technical services company supported by certified experts and personnel with proven competence in each respective field.'
                    : 'PT. ENERGI LINTANG KALIMA (ELINK) adalah perusahaan jasa dengan dukungan tenaga ahli dan personel yang bersertifikat serta memiliki kompetensi di masing - masing bidang.'}
                </p>
                <p className="text-base leading-relaxed text-[#0D2546]/90">
                  {isEn ? (
                    <>
                      We are dedicated to delivering the finest services and solutions in{' '}
                      <strong className="font-semibold text-[#07172E]">
                        Consultant, Certification, Inspection &amp; Assessment, Service &amp;
                        Installer, Welding Inspector &amp; NDT, as well as Technical &amp; Manpower
                      </strong>
                      .
                    </>
                  ) : (
                    <>
                      Kami berdedikasi untuk menghadirkan layanan dan solusi terbaik di bidang{' '}
                      <strong className="font-semibold text-[#07172E]">
                        Consultant, Certification, Inspection &amp; Assessment, Service &amp;
                        Installer, Welding Inspector &amp; NDT, serta Technical &amp; Manpower
                      </strong>
                      .
                    </>
                  )}
                </p>

                <div className="pt-2">
                  <h3 className="font-display text-sm font-bold text-[#07172E] mb-3">
                    {isEn ? 'Our Six Core Pillars' : 'Enam Pilar Utama Kami'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-flow-col sm:grid-rows-3 gap-3">
                    {disciplines.map((item, idx) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded border border-[#C8962E]/30 bg-[#F6F8FB] px-4 py-3 text-sm font-semibold text-[#07172E]"
                      >
                        <span className="font-mono text-xs text-[#B8841E] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Legalitas Block in Deep Dark Blue + Metallic Gold Trim */}
              <div className="lg:col-span-5 rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-7 sm:p-9 text-white shadow-2xl">
                <div className="flex items-center gap-3 text-[#F0CE75]">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold tracking-wider">
                    {isEn ? 'Official Corporate Legalities' : 'Legalitas Resmi Perusahaan'}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {isEn
                    ? 'Incorporation & Tax Compliance Documents'
                    : 'Dokumen Pendirian & Kepatuhan Pajak'}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {isEn
                    ? 'All service transactions, tax invoice issuance, and corporate procurement partnerships are backed by officially registered legal entity credentials.'
                    : 'Seluruh transaksi jasa, penerbitan faktur pajak, dan kemitraan pengadaan korporasi didukung legalitas badan hukum yang terdaftar resmi.'}
                </p>

                <div className="mt-6 space-y-4">
                  {legalRecords.map((record) => (
                    <div
                      key={record.label}
                      className="rounded border border-[#C8962E]/35 bg-[#0D2546] p-4"
                    >
                      <div className="text-xs font-medium text-[#E5BE5E]">
                        {record.label}
                      </div>
                      <div className="mt-1 font-mono text-sm sm:text-base font-medium text-white tabular-nums break-all">
                        {record.value}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {record.authority}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* 2. VISI MISI */}
      {activeSection === 'visi-misi' && (
        <motion.section
          key="visi-misi"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-[#F6F8FB] py-14 lg:py-20 text-[#07172E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="mx-auto max-w-4xl">
              <div className="relative overflow-hidden rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-1.5 shadow-xl">
                <span className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t border-r border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-3 w-3 border-b border-r border-[#E5BE5E]" />
                <div className="aspect-[1380/752] w-full overflow-hidden rounded">
                  <img
                    src="/images/home/elink9.jpeg"
                    alt={
                      isEn
                        ? 'Construction project operations and 3S workplace safety commitment at PT. ENERGI LINTANG KALIMA (ELINK)'
                        : 'Operasional proyek konstruksi dan penerapan budaya keselamatan 3S PT. ENERGI LINTANG KALIMA (ELINK)'
                    }
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-stretch">
              {/* Visi Panel (Deep Dark Blue + Gold Trim) */}
              <div className="rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-[#F0CE75]">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-xs font-bold tracking-wider">
                      {isEn ? 'Company Vision' : 'Visi Perusahaan'}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                    {isEn
                      ? 'Commitment, Excellence, and 3S Culture'
                      : 'Komitmen, Keunggulan, dan Budaya 3S'}
                  </h2>
                  <div className="mt-8 space-y-5">
                    {visionPoints.map((point, index) => (
                      <div
                        key={point}
                        className="flex items-start gap-4 rounded border border-[#C8962E]/30 bg-[#0D2546] p-5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#E5BE5E]/70 font-mono text-sm font-bold text-[#F0CE75] tabular-nums">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-base leading-relaxed text-slate-100">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 border-t border-[#C8962E]/25 pt-4 text-xs text-slate-300">
                  {isEn
                    ? '3S Principle: Before · During · After executing work.'
                    : 'Prinsip 3S: Sebelum · Sesaat · Sesudah melaksanakan pekerjaan.'}
                </div>
              </div>

              {/* Misi Panel (Crisp Light #FFFFFF + Gold Trim) */}
              <div className="rounded-lg border border-[#C8962E]/55 bg-white p-8 sm:p-10 text-[#07172E] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-[#B8841E]">
                    <Target className="h-5 w-5" />
                    <span className="text-xs font-bold tracking-wider">
                      {isEn ? 'Company Mission' : 'Misi Perusahaan'}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#07172E]">
                    {isEn
                      ? 'Operational Efficiency and Service Innovation'
                      : 'Efisiensi Operasional dan Inovasi Layanan'}
                  </h2>
                  <div className="mt-8 space-y-5">
                    {missionPoints.map((point, index) => (
                      <div
                        key={point}
                        className="flex items-start gap-4 rounded border border-[#C8962E]/35 bg-[#F6F8FB] p-5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#07172E] font-mono text-sm font-bold text-[#F0CE75] tabular-nums">
                          0{index + 1}
                        </span>
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#B8841E]" />
                          <p className="text-sm sm:text-base leading-relaxed text-[#0D2546]">
                            {point}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 border-t border-[#C8962E]/25 pt-4 text-xs text-[#0D2546]/70">
                  {isEn
                    ? 'Focused on punctual delivery, asset efficiency, and expanding partner networks.'
                    : 'Berorientasi pada ketepatan waktu, efisiensi aset, dan perluasan jaringan mitra.'}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* 3. KLIEN KAMI (PURE LOGO ONLY — ZERO TEXT LABELS) */}
      {activeSection === 'klien' && (
        <motion.section
          key="klien"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-[#0D2546] py-14 lg:py-20 border-b border-[#C8962E]/30"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-center gap-3 text-[#F0CE75]">
              <Award className="h-5 w-5" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {isEn ? 'Our Clients' : 'Klien Kami'}
              </h2>
            </div>

            {/* Pure Logo Grid — Strictly Zero Company Names, Captions, or Text Labels */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
              {CLIENT_LOGOS.map((client) => (
                <ClientLogoTile key={client.id} src={client.src} alt={client.alt} />
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
