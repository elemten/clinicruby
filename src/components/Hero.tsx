import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { taliaHeroApproved } from '../assets/images';
import { EASE_OUT } from '../lib/motion';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigateTo: (sectionId: string) => void;
  onSearchQuery?: (query: string) => void;
  lang: 'ar' | 'en';
}

export const Hero: React.FC<HeroProps> = ({ onNavigateTo, lang }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="relative bg-[#F8F4EF] md:px-5 md:pt-5">
      <div className="hero-viewport relative mx-auto max-w-[92rem] overflow-hidden bg-[#8e6f60] md:rounded-t-[2.25rem]">
        <motion.img
          src={taliaHeroApproved}
          alt={lang === 'ar' ? 'امرأة بإطلالة طبيعية ضمن هوية عيادات تاليا' : 'Natural beauty portrait for Talia Clinics'}
          className="absolute inset-0 h-full w-full object-cover object-[40%_center] md:object-center"
          initial={{ opacity: 1, transform: reduceMotion ? 'none' : 'scale(1.02)' }}
          animate={{ opacity: 1, transform: reduceMotion ? 'none' : 'scale(1)' }}
          transition={{ duration: reduceMotion ? 0.2 : 0.5, ease: EASE_OUT }}
          data-motion="transform"
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(42,31,26,0.05)_8%,rgba(42,31,26,0.08)_38%,rgba(42,31,26,0.82)_100%)] md:bg-[linear-gradient(90deg,rgba(42,31,26,0.03)_0%,rgba(92,67,55,0.08)_48%,rgba(139,101,83,0.42)_100%)]" />
        <div className="pointer-events-none absolute end-0 top-[10%] hidden h-48 w-20 bg-[#f2d6c6]/14 md:block" />
        <div className="pointer-events-none absolute end-[4%] top-[27%] hidden h-64 w-36 bg-[#fffdf9]/8 md:block" />

        <div className="hero-viewport editorial-shell relative z-10 grid md:grid-cols-2">
          <div className="hero-copy flex items-end md:items-center md:pb-10 md:pt-28 lg:ps-16">
            <motion.div
              initial={{ opacity: reduceMotion ? 1 : 0, transform: reduceMotion ? 'none' : 'translateY(12px)' }}
              animate={{ opacity: 1, transform: reduceMotion ? 'none' : 'translateY(0)' }}
              transition={{ duration: reduceMotion ? 0.2 : 0.25, delay: reduceMotion ? 0 : 0.08, ease: EASE_OUT }}
              className="w-full max-w-[38rem] text-white md:text-center"
              data-motion="transform"
            >
              <h1 className="font-display text-[clamp(2.65rem,5.5vw,5.8rem)] font-medium leading-[1.08] md:mx-auto">
                {lang === 'ar' ? (
                  <>
                    <span className="block">جمالك الطبيعي</span>
                    <span className="block">في مكان واحد</span>
                  </>
                ) : 'Natural beauty, cared for in one place'}
              </h1>
              <p className="mt-6 max-w-[34rem] text-sm leading-7 text-white/82 sm:text-base sm:leading-8 md:mx-auto">
                {lang === 'ar'
                  ? 'نقدم لك عناية متكاملة تجمع بين الطب المتقدم والخبرة الطبيعية التي تدوم.'
                  : 'Considered care that brings advanced medicine and naturally lasting results together.'}
              </p>
              <button onClick={() => onNavigateTo('services')} className="editorial-button pressable mt-7 min-w-[12rem] md:mx-auto">
                <span>{lang === 'ar' ? 'اكتشفي خدماتنا' : 'Explore our services'}</span>
                <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
              </button>
            </motion.div>
          </div>
          <div className="hidden md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
