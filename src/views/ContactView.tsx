import { motion } from 'motion/react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO, getCompanyContent } from '../data/company';

export function ContactView() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { address, whatsappDefaultMessage } = getCompanyContent(lang);
  const waHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#F6F8FB] text-[#07172E]">
      {/* Dark Blue Header */}
      <section className="relative bg-[#07172E] border-b border-[#C8962E]/40 py-12 sm:py-16 text-white">
        <div className="pointer-events-none absolute inset-0 architectural-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-[#E5BE5E]">
            {isEn ? 'Contact Us' : 'Hubungi Kami'} · {COMPANY_INFO.name}
          </div>
          <h1
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white"
            style={{ textWrap: 'balance' }}
          >
            {isEn
              ? 'Consultation, Site Survey Scheduling & Quotation'
              : 'Konsultasi, Penjadwalan Survei Lapangan dan Quotation'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            {isEn
              ? 'Connect directly with our ELINK team through our Bekasi head office, official WhatsApp channel, or corporate email correspondence.'
              : 'Anda akan terhubung langsung dengan tim kami ELINK melalui kantor kami di Bekasi, saluran WhatsApp resmi atau melalui korespondensi email korporasi.'}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Left: Field Inspection Photo (/images/home/elink4.jpeg) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-5 flex"
            >
              <div className="relative w-full aspect-square lg:aspect-auto rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-2 shadow-xl">
                <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 h-3 w-3 border-t border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 h-3 w-3 border-t border-r border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 h-3 w-3 border-b border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 h-3 w-3 border-b border-r border-[#E5BE5E]" />
                <img
                  src="/images/home/elink4.jpeg"
                  alt={
                    isEn
                      ? 'Heavy equipment field inspection and SIA SILO certification by PT. ENERGI LINTANG KALIMA (ELINK)'
                      : 'Inspeksi alat berat dan sertifikasi SIA SILO oleh tim engineer PT. ENERGI LINTANG KALIMA (ELINK)'
                  }
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded object-cover"
                />
              </div>
            </motion.div>

            {/* Right: 4 Luxury Dark Blue & Gold Contact Cards (2x2 Grid) */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.05 }}
                className="rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-7 text-white shadow-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="mt-5 text-xs font-semibold tracking-wider text-[#E5BE5E]">
                  {isEn ? 'Head Office Address' : 'Alamat Kantor Pusat'}
                </div>
                <p className="mt-2 text-base font-semibold leading-relaxed text-white">
                  {address}
                </p>
              </motion.div>

              {/* Phone / WhatsApp Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.1 }}
                className="rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-7 text-white shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-xs font-semibold tracking-wider text-[#E5BE5E]">
                    {isEn ? 'Official Phone & WhatsApp' : 'Telepon & WhatsApp Resmi'}
                  </div>
                  <p className="mt-2 font-mono text-xl font-bold text-white tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-[#F0CE75]/70 gold-gradient-bg px-3.5 py-2 text-xs font-bold text-[#07172E] hover:brightness-105"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Chat WhatsApp</span>
                  </a>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded border border-[#C8962E]/50 bg-[#0D2546] px-3.5 py-2 text-xs font-semibold text-[#F0CE75] hover:border-[#F0CE75]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{isEn ? 'Call' : 'Telepon'}</span>
                  </a>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.15 }}
                className="rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-7 text-white shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-xs font-semibold tracking-wider text-[#E5BE5E]">
                    {isEn ? 'Corporate Email' : 'Email Korporasi'}
                  </div>
                  <p className="mt-2 font-sans text-[15px] sm:text-base lg:text-[14px] xl:text-[17px] font-semibold tracking-tight text-white whitespace-nowrap">
                    {COMPANY_INFO.email}
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-2 rounded border border-[#C8962E]/50 bg-[#0D2546] px-4 py-2 text-xs font-semibold text-[#F0CE75] hover:border-[#F0CE75]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{isEn ? 'Send Direct Email' : 'Kirim Email Langsung'}</span>
                  </a>
                </div>
              </motion.div>

              {/* Operating Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.2 }}
                className="rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-7 text-white shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-xs font-semibold tracking-wider text-[#E5BE5E]">
                    {isEn ? 'Operating Hours' : 'Jam Operasional'}
                  </div>
                  <div className="mt-3 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2 border-b border-[#C8962E]/20 pb-2">
                      <span className="text-slate-200 font-medium">
                        {isEn ? 'Monday - Friday' : 'Senin - Jumat'}
                      </span>
                      <span className="font-mono font-semibold text-[#F0CE75] tabular-nums">
                        09:00 - 17:00
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 font-medium">
                        {isEn ? 'Saturday & Sunday' : 'Sabtu & Minggu'}
                      </span>
                      <span className="font-semibold text-slate-400">
                        {isEn ? 'Closed' : 'Tutup'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Second Row: On-Site Engineering Showcase with elink10.jpeg */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28 }}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-8 rounded-lg border border-[#C8962E]/60 bg-[#07172E] p-7 sm:p-10 text-white shadow-xl flex flex-col justify-between">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#E5BE5E]">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs font-semibold tracking-wider">
                    {isEn ? 'On-Site Inspection & Engineering Support' : 'Survei Lapangan & Dukungan Teknis'}
                  </span>
                </div>

                <h2
                  className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {isEn
                    ? 'Ready for Site Visits Across Industrial Estates & Nationwide'
                    : 'Tim Lapangan Siap Mendampingi ke Lokasi Industri & Proyek Anda'}
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {isEn
                    ? 'Our certified engineers and inspectors are ready to visit your factory, power plant, commercial building, or warehouse across Bekasi, Cikarang, Karawang, Jabodetabek, and throughout Indonesia.'
                    : 'Engineer dan inspektor bersertifikat kami siap melakukan kunjungan survei lokasi, pemeriksaan sistem mekanikal elektrikal, pengujian NDT, maupun verifikasi kelayakan operasi di kawasan industri Bekasi, Cikarang, Karawang, Jabodetabek, hingga seluruh Indonesia.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {(isEn
                    ? [
                        'Free initial technical consultation & scope review',
                        'Official quotation & transparent timeline',
                        'Certified ASNT Level II & Kemnaker specialists',
                        'Strict 3S workplace safety procedures on site',
                      ]
                    : [
                        'Konsultasi teknis awal & pemetaan ruang lingkup gratis',
                        'Penawaran resmi (Quotation) & jadwal kerja terukur',
                        'Didukung personel bersertifikat ASNT Level II & Kemnaker',
                        'Penerapan prosedur keselamatan 3S di setiap area kerja',
                      ]
                  ).map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded border border-[#C8962E]/25 bg-[#0D2546] px-4 py-3 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5BE5E]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#C8962E]/25 flex flex-wrap items-center gap-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[#F0CE75] gold-gradient-bg px-5 py-3 text-xs sm:text-sm font-bold text-[#07172E] transition-transform hover:brightness-105 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {isEn ? 'Schedule Survey via WhatsApp' : 'Jadwalkan Survei via WhatsApp'}
                  </span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2 rounded border border-[#C8962E]/50 bg-[#0D2546] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F0CE75] transition-colors hover:border-[#F0CE75]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{isEn ? 'Request Official Quotation' : 'Minta Quotation via Email'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex">
              <div className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[420px] rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-2 shadow-xl">
                <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 h-3 w-3 border-t border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 h-3 w-3 border-t border-r border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 h-3 w-3 border-b border-l border-[#E5BE5E]" />
                <span className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 h-3 w-3 border-b border-r border-[#E5BE5E]" />
                <img
                  src="/images/home/elink10.jpeg"
                  alt={
                    isEn
                      ? 'Certified engineering team of PT. ENERGI LINTANG KALIMA (ELINK) conducting industrial generator inspection on site'
                      : 'Tim engineer PT. ENERGI LINTANG KALIMA (ELINK) melakukan inspeksi unit genset industri di lapangan'
                  }
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded object-cover object-bottom"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
