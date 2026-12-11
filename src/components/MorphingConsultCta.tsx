import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO, getCompanyContent } from '../data/company';

interface MorphingConsultCtaProps {
  isFloating: boolean;
}

export function MorphingConsultCta({ isFloating }: MorphingConsultCtaProps) {
  const { lang } = useLanguage();
  const [showBubble, setShowBubble] = useState(false);

  const waHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    getCompanyContent(lang).whatsappDefaultMessage
  )}`;

  useEffect(() => {
    if (!isFloating) {
      setShowBubble(false);
      return;
    }

    let intervalId: number | undefined;
    let hideTimeoutId: number | undefined;

    const triggerCycle = () => {
      setShowBubble(true);
      hideTimeoutId = window.setTimeout(() => {
        setShowBubble(false);
      }, 3600);
    };

    const initialDelayId = window.setTimeout(() => {
      triggerCycle();
      intervalId = window.setInterval(triggerCycle, 7200);
    }, 600);

    return () => {
      window.clearTimeout(initialDelayId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (hideTimeoutId !== undefined) window.clearTimeout(hideTimeoutId);
    };
  }, [isFloating]);

  return (
    <AnimatePresence>
      {isFloating && (
        <motion.div
          key="floating-wa-container"
          initial={{ scale: 0.45, opacity: 0, x: 24, y: '-50%' }}
          animate={{ scale: 1, opacity: 1, x: 0, y: '-50%' }}
          exit={{ scale: 0.45, opacity: 0, x: 24, y: '-50%' }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-1/2 right-3 sm:right-4 md:right-7 z-40 flex items-center gap-2.5"
        >
          <AnimatePresence>
            {showBubble && (
              <motion.a
                key="wa-chat-bubble"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === 'en' ? 'Contact us via WhatsApp' : 'Hubungi kami via WhatsApp'}
                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.92 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center gap-2 rounded-lg border border-[#F0CE75]/80 bg-[#07172E]/95 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(4,12,26,0.55)] hover:border-[#F0CE75] hover:bg-[#0D2546] whitespace-nowrap"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
                </span>
                <span>{lang === 'en' ? 'Contact us' : 'Hubungi kami'}</span>
                <span
                  aria-hidden="true"
                  className="absolute -right-[6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border-t border-r border-[#F0CE75]/80 bg-[#07172E]"
                />
              </motion.a>
            )}
          </AnimatePresence>

          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={lang === 'en' ? 'Free Consultation via WhatsApp' : 'Konsultasi Gratis via WhatsApp'}
            title={lang === 'en' ? 'Free Consultation via WhatsApp' : 'Konsultasi Gratis via WhatsApp'}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#F0CE75] bg-[#07172E] text-[#F0CE75] shadow-[0_10px_32px_rgba(7,23,46,0.55),0_0_24px_rgba(200,150,46,0.35)] transition-colors duration-150 hover:bg-[#0D2546]"
          >
            <MessageCircle className="h-5 w-5 md:h-6 md:w-6 fill-[#C8962E]/20" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
