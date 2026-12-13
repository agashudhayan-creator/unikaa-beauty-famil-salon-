import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SALON_CONFIG } from '../config/salonConfig';
import { buildWhatsAppBookingUrl } from '../logic/bookingLogic';

interface MobileActionBarProps {
  onBookClick: () => void;
}

/**
 * Compact sticky mobile action bar (52px tall, < 8% mobile viewport height).
 */
export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onBookClick }) => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-30 h-[52px] border-t border-[#d4af61]/25 bg-[#09080c]/95 backdrop-blur-lg px-2 flex items-center justify-around gap-1.5"
      role="navigation"
      aria-label="Quick salon actions"
    >
      <a
        href={`tel:${SALON_CONFIG.brand.phoneDial}`}
        className="flex-1 h-9 rounded-lg border border-[#d4af61]/20 bg-[#14111b] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#f5efe6] whitespace-nowrap"
      >
        <Phone className="w-3.5 h-3.5 text-[#d4af61]" aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={buildWhatsAppBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 h-9 rounded-lg border border-[#d4af61]/20 bg-[#14111b] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#f5efe6] whitespace-nowrap"
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#d88c9a]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={onBookClick}
        className="flex-1 h-9 rounded-lg bg-[#d4af61] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#07060a] whitespace-nowrap cursor-pointer"
      >
        <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Book Slot</span>
      </button>
    </div>
  );
};
