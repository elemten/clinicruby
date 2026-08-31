import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Quote } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';
import { quoteOrchid } from '../assets/images';

interface QuoteBannerSectionProps { lang: 'ar' | 'en' }

export const QuoteBannerSection: React.FC<QuoteBannerSectionProps> = ({ lang }) => {
  const [activeQuote, setActiveQuote] = useState(0);
  const reduceMotion = useReducedMotion();
  const quotes = [
    {
      ar: 'الجمال الطبيعي الحقيقي هو أن تبدو ملامحك أكثر راحة وإشراقاً، من دون أن تفقد هويتها.',
      en: 'Natural beauty is your own expression looking rested, radiant and unmistakably yours.',
      authorAr: 'فلسفة الرعاية في عيادات تاليا',
      authorEn: 'The Talia care philosophy',
    },
    {
      ar: 'اختيار التقنية المناسبة يبدأ دائماً بفهم البشرة، لا باتباع الحل الأكثر شيوعاً.',
      en: 'The right technology starts with understanding the skin, not following the most common solution.',
      authorAr: 'فريق تاليا الطبي',
      authorEn: 'Talia medical team',
    },
  ];
  const quote = quotes[activeQuote];

  return (
    <section className="relative min-h-[34rem] overflow-hidden bg-[#302f2d] text-white">
      <img src={quoteOrchid} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-[#292724]/55" />
      <div className="editorial-shell relative flex min-h-[34rem] items-center justify-center py-20 text-center">
        <div className="max-w-4xl">
          <Quote className="mx-auto h-9 w-9 rotate-180 stroke-[1.2] text-[#e6a17c]" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeQuote}
              initial={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(12px)', filter: 'blur(2px)' }}
              animate={{ opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' }}
              exit={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(-8px)', filter: 'blur(2px)' }}
              transition={{ duration: reduceMotion ? 0.2 : 0.28, ease: EASE_OUT }}
              data-motion="transform"
            >
              <blockquote className="mt-7 font-display text-3xl leading-[1.55] text-balance sm:text-5xl">
                “{lang === 'ar' ? quote.ar : quote.en}”
              </blockquote>
              <p className="mt-6 text-xs tracking-[0.12em] text-[#f2d6c6]">
                {lang === 'ar' ? quote.authorAr : quote.authorEn}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-7 flex justify-center gap-2">
            {quotes.map((_, index) => (
              <button key={index} onClick={() => setActiveQuote(index)} className="pressable tap-target flex items-center justify-center" aria-label={`Quote ${index + 1}`}>
                <span className={`h-px w-8 ${activeQuote === index ? 'bg-[#e6a17c]' : 'bg-white/35'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
