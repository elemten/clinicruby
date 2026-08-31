import React from 'react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

const WHATSAPP_NUMBER = '966501234567';

interface WhatsAppButtonProps {
  lang: 'ar' | 'en';
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ lang }) => {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lang === 'ar' ? 'مرحباً عيادات تاليا، أرغب بالاستفسار' : 'Hello Talia Clinics, I would like to enquire'
  )}`;
  const label = lang === 'ar' ? 'تواصلي معنا عبر واتساب' : 'Chat with us on WhatsApp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="whatsapp-action group pressable pointer-events-auto relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#1fb858] sm:h-[3.75rem] sm:w-[3.75rem]"
    >
      <WhatsAppIcon />
      <span className="whatsapp-tooltip pointer-events-none absolute inset-inline-end-full me-3 hidden whitespace-nowrap rounded-full bg-[#292724] px-3 py-2 text-xs font-bold text-white opacity-0 lg:block">
        {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
      </span>
    </a>
  );
};
