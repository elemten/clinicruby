import React from 'react';
import { Calendar, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigateTo: (sectionId: string) => void;
  onOpenBooking: () => void;
}

const FOOTER_LINKS = [
  { id: 'clinic', label: 'عن تاليا' },
  { id: 'services', label: 'الخدمات' },
  { id: 'doctors', label: 'الفريق الطبي' },
  { id: 'branches', label: 'الفروع' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateTo, onOpenBooking }) => {
  return (
    <footer className="relative overflow-hidden bg-[#292724] pb-8 pt-20 text-white sm:pt-24">
      <svg className="pointer-events-none absolute inset-x-0 top-24 h-80 w-full text-[#e6a17c]/28" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-40 70C260 330 940 330 1240 70" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M-60 112C280 354 920 354 1260 112" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
      </svg>

      <div className="editorial-shell relative">
        <div className="text-center">
          <button onClick={() => onNavigateTo('hero')} className="pressable tap-target inline-flex flex-col items-center justify-center" aria-label="العودة للرئيسية">
            <span className="font-display text-5xl tracking-[0.28em] sm:text-6xl">TALIA</span>
            <span className="mt-2 text-[0.62rem] tracking-[0.48em] text-[#e6a17c]">CLINICS</span>
          </button>
          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/58">رعاية طبية تجميلية متخصصة ضمن تجربة هادئة وواضحة.</p>
        </div>

        <nav className="relative z-10 mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-2 border-y border-white/10 py-4" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <button key={link.id} onClick={() => onNavigateTo(link.id)} className="pressable tap-target text-xs text-white/62 hover:text-white">
              {link.label}
            </button>
          ))}
          <button onClick={onOpenBooking} className="editorial-button pressable min-h-11 px-5 py-2 text-xs">
            <Calendar className="h-4 w-4" />
            <span>احجزي موعدك</span>
          </button>
        </nav>

        <div className="mt-7 flex flex-col items-center justify-center gap-2 text-xs text-white/48 sm:flex-row sm:gap-8">
          <a href="tel:0112345678" className="pressable tap-target flex items-center gap-2"><Phone className="h-4 w-4 text-[#e6a17c]" />0112345678</a>
          <button onClick={() => onNavigateTo('branches')} className="pressable tap-target flex items-center gap-2"><MapPin className="h-4 w-4 text-[#e6a17c]" />الرياض · جدة · الخبر</button>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-center text-[0.65rem] text-white/30 sm:flex-row sm:items-center sm:justify-between sm:text-start">
          <p>© 2026 عيادات تاليا للتجميل والجلدية. جميع الحقوق محفوظة.</p>
          <p>ترخيص مجمع طبي متخصص رقم 140029318</p>
        </div>
      </div>
    </footer>
  );
};
