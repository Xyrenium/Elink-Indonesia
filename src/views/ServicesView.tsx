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
import { COMPANY_INFO } from '../data/company';
import { SERVICES, ServiceCategoryId, ServiceItem } from '../data/services';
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
  const [modalService, setModalService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (focusedService) {
      const target = SERVICES.find((s) => s.id === focusedService) || null;
      if (target) {
        setModalService(target);
      }
    }
  }, [focusedService]);

  const handleCloseModal = () => {
    setModalService(null);
  };

  const visibleServices = focusedService
    ? SERVICES.filter((s) => s.id === focusedService)
    : SERVICES;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#F6F8FB] text-[#07172E]">
      {/* Dark Blue Architectural Services Header */}
      <section className="relative bg-[#07172E] border-b border-[#C8962E]/40 py-12 sm:py-16 text-white">
        <div className="pointer-events-none absolute inset-0 architectural-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-[#E5BE5E]">
            Katalog Layanan Teknik · {COMPANY_INFO.name}
          </div>
          <h1
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white"
            style={{ textWrap: 'balance' }}
          >
            Solusi Rekayasa, Inspeksi, Sertifikasi &amp; Manpower Terpadu
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Pilih kategori layanan di bawah untuk melihat spesifikasi standar, metode pengujian,
            serta dokumen resmi yang diterbitkan bagi fasilitas industri Anda.
          </p>

          {/* Interactive Category Filter Bar */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onFocusService(null)}
              className={`rounded border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                focusedService === null
                  ? 'border-[#F0CE75] gold-gradient-bg text-[#07172E]'
                  : 'border-[#C8962E]/35 bg-[#0D2546] text-slate-200 hover:border-[#E5BE5E]'
              }`}
            >
              Semua Kategori (06)
            </button>
            {SERVICES.map((service) => {
              const isSelected = focusedService === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onFocusService(service.id)}
                  className={`rounded border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#F0CE75] gold-gradient-bg text-[#07172E]'
                      : 'border-[#C8962E]/35 bg-[#0D2546] text-slate-200 hover:border-[#E5BE5E]'
                  }`}
                >
                  {service.index}. {service.menuLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Luxury Dark-Blue & Gold-Trimmed Service Cards Grid */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service, index) => {
              const Icon = getServiceIcon(service.id);
              const isHighlighted = focusedService === service.id;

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
                          Kategori {service.index}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold text-white">
                      {service.title}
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
                            {group.items.slice(0, 5).map((item) => (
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
                      onClick={() => setModalService(service)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-[#F0CE75]/80 gold-gradient-bg px-4 py-2.5 text-xs sm:text-sm font-bold text-[#07172E] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4" />
                      <span>Lihat Detail</span>
                    </button>

                    <a
                      href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
                        `Halo PT Energi Lintang Kalima (ELINK), saya ingin konsultasi mengenai layanan ${service.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Konsultasi WhatsApp ${service.title}`}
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
                Tampilkan Seluruh 6 Kategori Layanan
              </button>
            </div>
          )}
        </div>
      </section>

      <ServiceDetailModal service={modalService} onClose={handleCloseModal} />
    </div>
  );
}
