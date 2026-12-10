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
          initial={{ scale: 0.45, opacity: 0, x: 24, y: '-50%' }}
          animate={{ scale: 1, opacity: 1, x: 0, y: '-50%' }}
          exit={{ scale: 0.45, opacity: 0, x: 24, y: '-50%' }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-1/2 right-3 sm:right-4 md:right-7 z-40 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border-2 border-[#F0CE75] bg-[#07172E] text-[#F0CE75] shadow-[0_10px_32px_rgba(7,23,46,0.55),0_0_24px_rgba(200,150,46,0.35)] transition-colors duration-150 hover:bg-[#0D2546]"
        >
          <MessageCircle className="h-5 w-5 md:h-6 md:w-6 fill-[#C8962E]/20" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
