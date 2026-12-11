import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Eye,
  Flame,
  HardHat,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/company';
import { getServices, ServiceCategoryId } from '../data/services';
import { ServiceDetailModal } from '../components/ServiceDetailModal';

interface ServicesViewProps {
  focusedService: ServiceCategoryId | null;
  onFocusService: (id: ServiceCategoryId | null) => void;
}

function getServiceIcon(id: ServiceCategoryId) {
  switch (id) {
    case 'sertifikasi':
      return ShieldCheck;
    case 'inspeksi':
      return SearchCheck;
    case 'welding-ndt':
      return Flame;
    case 'servis-installer':
      return Wrench;
    case 'manpower':
      return HardHat;
    case 'konsultasi':
      return MessageCircle;
  }
}

export function ServicesView({
  focusedService,
  onFocusService,
}: ServicesViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const services = getServices(lang);

  const [modalServiceId, setModalServiceId] = useState<ServiceCategoryId | null>(null);

  useEffect(() => {
    if (focusedService) {
      const target = services.find((s) => s.id === focusedService);
      if (target) {
        setModalServiceId(target.id);
      }
    }
  }, [focusedService, services]);

  const modalService = modalServiceId
    ? services.find((s) => s.id === modalServiceId) ?? null
    : null;

  const handleCloseModal = () => {
    setModalServiceId(null);
  };

  const visibleServices = focusedService
    ? services.filter((s) => s.id === focusedService)
    : services;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#F6F8FB] text-[#07172E]">
      {/* Luxury Dark-Blue & Gold-Trimmed Service Cards Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-lg border border-[#C8962E]/70 bg-[#07172E] p-1.5 shadow-xl">
              <span className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t border-l border-[#E5BE5E]" />
              <span className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t border-r border-[#E5BE5E]" />
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b border-l border-[#E5BE5E]" />
              <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-3 w-3 border-b border-r border-[#E5BE5E]" />
              <div className="aspect-video w-full overflow-hidden rounded">
                <img
                  src="/images/home/elink8.jpeg"
                  alt={
                    isEn
                      ? 'Certified Welding Inspector and ASNT Level II NDT testing by PT. ENERGI LINTANG KALIMA (ELINK)'
                      : 'Pengawasan Welding Inspector dan pengujian NDT ASNT Level II PT. ENERGI LINTANG KALIMA (ELINK)'
                  }
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service, index) => {
              const Icon = getServiceIcon(service.id);
              const isHighlighted = focusedService === service.id;

              const waText = isEn
                ? `Hello PT. ENERGI LINTANG KALIMA (ELINK), I would like to consult regarding ${service.title}.`
                : `Halo PT. ENERGI LINTANG KALIMA (ELINK), saya ingin konsultasi mengenai layanan ${service.title}.`;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.04 }}
                  className={`flex flex-col justify-between rounded-lg border bg-[#07172E] p-7 text-white shadow-xl transition-all duration-200 ${
                    isHighlighted
                      ? 'border-[#F0CE75] ring-1 ring-[#F0CE75]/50'
                      : 'border-[#C8962E]/50 hover:border-[#F0CE75]'
                  }`}
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between border-b border-[#C8962E]/25 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#E5BE5E] tabular-nums">
                          {isEn ? `Category ${service.index}` : `Kategori ${service.index}`}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white">
                      {service.id === 'servis-installer' ? (
                        isEn ? (
                          <>
                            <span className="block">Service &amp; Installer</span>
                            <span className="block">Mechanical - Electrical</span>
                          </>
                        ) : (
                          <>
                            <span className="block">Servis &amp; Installer</span>
                            <span className="block">Mekanikal - Elektrikal</span>
                          </>
                        )
                      ) : (
                        service.title
                      )}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {service.shortSummary}
                    </p>

                    {/* Structured Scope List */}
                    <div className="mt-5 space-y-2 border-t border-[#C8962E]/20 pt-4">
                      {service.subGroups?.map((group) => (
                        <div key={group.groupTitle} className="space-y-1.5">
                          <div className="text-xs font-semibold text-[#F0CE75]">
                            {group.groupTitle}
                          </div>
                          <ul className="space-y-1.5">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5BE5E]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-7 flex items-center gap-3 border-t border-[#C8962E]/25 pt-5">
                    <button
                      type="button"
                      onClick={() => setModalServiceId(service.id)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#F0CE75]/80 gold-gradient-bg px-4 py-2.5 text-xs sm:text-sm font-bold text-[#07172E] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4" />
                      <span>{isEn ? 'View Details' : 'Lihat Detail'}</span>
                    </button>

                    <a
                      href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(waText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        isEn
                          ? `WhatsApp Consultation ${service.title}`
                          : `Konsultasi WhatsApp ${service.title}`
                      }
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#C8962E]/60 bg-[#0D2546] text-[#F0CE75] transition-colors hover:border-[#F0CE75] hover:bg-[#13325E]"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {focusedService && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => onFocusService(null)}
                className="rounded border border-[#07172E] bg-[#07172E] px-6 py-2.5 text-sm font-semibold text-[#F0CE75] hover:bg-[#0D2546] transition-colors cursor-pointer"
              >
                {isEn ? 'Show All 6 Service Categories' : 'Tampilkan Seluruh 6 Kategori Layanan'}
              </button>
            </div>
          )}
        </div>
      </section>

      <ServiceDetailModal service={modalService} onClose={handleCloseModal} />
    </div>
  );
}
