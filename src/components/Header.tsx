import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Globe, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface HeaderProps {
  onOpenBooking: () => void;
  onNavigateTo: (sectionId: string) => void;
  savedAppointmentsCount: number;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onNavigateTo,
  savedAppointmentsCount,
  lang,
  onToggleLang,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useDialogAccessibility(isMobileMenuOpen, mobileMenuRef, () => setIsMobileMenuOpen(false));

  const navItems = lang === 'ar'
    ? [
        { id: 'clinic', label: 'عن تاليا' },
        { id: 'services', label: 'العلاجات' },
        { id: 'offers', label: 'العروض' },
        { id: 'doctors', label: 'فريقنا' },
        { id: 'before-after', label: 'النتائج' },
        { id: 'branches', label: 'الفروع' },
      ]
    : [
        { id: 'clinic', label: 'About' },
        { id: 'services', label: 'Treatments' },
        { id: 'offers', label: 'Offers' },
        { id: 'doctors', label: 'Our team' },
        { id: 'before-after', label: 'Results' },
        { id: 'branches', label: 'Locations' },
      ];

  const handleNavClick = (id: string) => {
    onNavigateTo(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`absolute inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        isMobileMenuOpen
          ? 'border-[#8d6b5a]/15 bg-[#F8F4EF]/92 text-[#292724] shadow-[0_8px_32px_rgba(70,48,38,0.06)] backdrop-blur-xl'
          : 'border-transparent bg-transparent text-white'
      }`}
    >
      <div className="editorial-shell flex h-[4.75rem] items-center justify-between gap-3 lg:h-[5.5rem]">
        <button
          onClick={() => handleNavClick('hero')}
          className="pressable tap-target relative z-10 flex min-w-0 items-center gap-3"
          aria-label={lang === 'ar' ? 'العودة للرئيسية' : 'Back to home'}
        >
          <span className="font-display text-[1.65rem] tracking-[0.28em] sm:text-[2rem]">TALIA</span>
          <span className="hidden border-s border-current/30 ps-3 text-[0.55rem] font-medium tracking-[0.24em] sm:block">
            CLINICS
          </span>
        </button>

        <nav className="hidden items-center gap-5 xl:flex" aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="pressable tap-target relative px-1 text-[0.72rem] font-medium tracking-[0.06em] after:absolute after:inset-x-1 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#b97859] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={`relative z-10 flex items-center gap-1 rounded-full p-1 sm:gap-2 ${isMobileMenuOpen ? 'bg-transparent text-[#292724]' : 'bg-[#F8F4EF]/84 text-[#292724] backdrop-blur-md xl:bg-transparent xl:text-white xl:backdrop-blur-none'}`}>
          <button
            onClick={() => handleNavClick('services')}
            className="pressable tap-target hidden items-center justify-center rounded-full md:flex"
            aria-label={lang === 'ar' ? 'البحث في الخدمات' : 'Search services'}
          >
            <Search className="h-[1.1rem] w-[1.1rem] stroke-[1.6]" />
          </button>
          <button
            onClick={onToggleLang}
            className="pressable tap-target hidden items-center justify-center gap-1 text-[0.68rem] font-semibold sm:flex"
          >
            <Globe className="h-4 w-4 stroke-[1.6]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
          <button
            onClick={onOpenBooking}
            className="pressable tap-target relative flex items-center justify-center rounded-full"
            aria-label={lang === 'ar' ? 'حجوزاتي' : 'Appointments'}
          >
            <ShoppingBag className="h-[1.1rem] w-[1.1rem] stroke-[1.6]" />
            {savedAppointmentsCount > 0 && (
              <span className="absolute end-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e6a17c] px-1 text-[0.55rem] font-bold">
                {savedAppointmentsCount}
              </span>
            )}
          </button>
          <button onClick={onOpenBooking} className="editorial-button pressable hidden sm:inline-flex">
            <Calendar className="h-4 w-4 stroke-[1.6]" />
            <span>{lang === 'ar' ? 'احجزي موعدك' : 'Book now'}</span>
          </button>
          <button
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="pressable tap-target flex items-center justify-center xl:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6 stroke-[1.5]" /> : <Menu className="h-6 w-6 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Navigation menu'}
            initial={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(-12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0)' }}
            exit={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(-12px)' }}
            transition={{ duration: reduceMotion ? 0.15 : 0.22, ease: EASE_OUT }}
            className="border-t border-[#8d6b5a]/15 bg-[#F8F4EF] xl:hidden"
            data-motion="transform"
          >
            <nav className="editorial-shell flex max-h-[calc(100dvh-4.75rem)] flex-col overflow-y-auto py-5">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="pressable tap-target flex items-center justify-between border-b border-[#8d6b5a]/15 py-3 text-start font-display text-2xl"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#b97859]">0{index + 1}</span>
                </button>
              ))}
              <div className="mt-5 flex items-center justify-between gap-3">
                <button onClick={onToggleLang} className="pressable tap-target flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
                </button>
                <button onClick={onOpenBooking} className="editorial-button pressable">
                  {lang === 'ar' ? 'احجزي الآن' : 'Book now'}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
