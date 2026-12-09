import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface MorphingConsultCtaProps {
  isFloating: boolean;
}

export function MorphingConsultCta({ isFloating }: MorphingConsultCtaProps) {
  const waHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappDefaultMessage
  )}`;

  return (
    <AnimatePresence>
      {isFloating && (
        <motion.a
          key="floating-wa"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi Gratis via WhatsApp"
          title="Konsultasi Gratis via WhatsApp"
          initial={{ scale: 0.45, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.45, opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-20 right-4 md:bottom-7 md:right-7 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F0CE75] bg-[#07172E] text-[#F0CE75] shadow-[0_10px_32px_rgba(7,23,46,0.55),0_0_24px_rgba(200,150,46,0.35)] transition-transform duration-150 hover:scale-105 hover:bg-[#0D2546] active:scale-95"
        >
          <MessageCircle className="h-6 w-6 fill-[#C8962E]/20" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
