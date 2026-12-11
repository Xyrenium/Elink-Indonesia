import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { ServiceItem } from '../data/services';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  const { lang } = useLanguage();
  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  const buildWhatsappHref = (title: string) => {
    const text =
      lang === 'en'
        ? `Hello PT. ENERGI LINTANG KALIMA (ELINK), I would like to consult regarding "${title}". Please share technical details and a survey/quotation schedule.`
        : `Halo PT. ENERGI LINTANG KALIMA (ELINK), saya ingin berkonsultasi mengenai layanan "${title}". Mohon informasi teknis dan jadwal survei/penawaran.`;
    return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const modalContent = (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040D1B]/80 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] sm:max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[#C8962E]/70 bg-[#07172E] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Gold Top Accent Line */}
            <div className="h-1 w-full gold-gradient-bg shrink-0" />

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C8962E]/25 bg-[#0D2546] px-5 py-5 sm:px-7">
              <div>
                <div className="font-mono text-xs tracking-wider text-[#E5BE5E]">
                  {lang === 'en'
                    ? `Service ${service.index} · Technical Specifications`
                    : `Layanan ${service.index} · Spesifikasi Teknis`}
                </div>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {service.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close service details' : 'Tutup detail layanan'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#C8962E]/40 bg-[#07172E] text-slate-200 transition-colors hover:border-[#F0CE75] hover:text-[#F0CE75] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                {service.description}
              </p>

              {/* Standards (when enabled) & Deliverables */}
              <div
                className={
                  service.showStandards
                    ? 'grid grid-cols-1 gap-4 md:grid-cols-2'
                    : ''
                }
              >
                {service.showStandards && (
                  <div className="rounded border border-[#C8962E]/25 bg-[#0A1E3B] p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#F0CE75]">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>
                        {lang === 'en'
                          ? 'Reference Standards & Regulations'
                          : 'Standar & Regulasi Acuan'}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {service.standards.map((std) => (
                        <li
                          key={std}
                          className="text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8962E] shrink-0" />
                          <span>{std}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded border border-[#C8962E]/25 bg-[#0A1E3B] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F0CE75]">
                    <FileCheck2 className="h-4 w-4 shrink-0" />
                    <span>{service.deliverablesTitle ?? 'Deliverables & Output'}</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {service.deliverables.map((del) => {
                      const numbered = del.match(/^(\d{2}\.)\s+(.*)$/);
                      return (
                        <li
                          key={del}
                          className="text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2"
                        >
                          {numbered ? (
                            <>
                              <span className="font-mono text-xs font-semibold text-[#E5BE5E] tabular-nums shrink-0 mt-0.5">
                                {numbered[1]}
                              </span>
                              <span>{numbered[2]}</span>
                            </>
                          ) : (
                            <>
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8962E] shrink-0" />
                              <span>{del}</span>
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Execution Methodology */}
              <div className="rounded border border-[#C8962E]/25 bg-[#F6F8FB] p-4 sm:p-5 text-[#07172E]">
                <h4 className="font-display text-sm font-bold text-[#07172E]">
                  {lang === 'en'
                    ? 'Execution Stages & Quality Control'
                    : 'Tahapan Eksekusi & Pengendalian Mutu'}
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.methodology.map((step, idx) => (
                    <div
                      key={step}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D2546]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#B8841E] tabular-nums shrink-0 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#C8962E]/25 bg-[#0D2546] px-5 py-4 sm:px-7 shrink-0">
              <div className="text-xs text-slate-300">
                {lang === 'en'
                  ? 'Need a site survey schedule or official quotation? Contact our service team.'
                  : 'Butuh jadwal survei atau penawaran resmi? Hubungi tim service kami.'}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded border border-slate-500/50 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'Tutup'}
                </button>
                <a
                  href={buildWhatsappHref(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border border-[#F0CE75]/80 gold-gradient-bg px-5 py-2.5 text-xs sm:text-sm font-bold text-[#07172E] shadow-lg transition-transform duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Consult via WhatsApp' : 'Konsultasi via WhatsApp'}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
