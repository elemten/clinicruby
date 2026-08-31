import React, { useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { gsap, useGSAP } from '../lib/gsap';
import { clinicHero, doctorConsult } from '../assets/images';

interface BeautyClinicSectionProps {
  onOpenBooking: () => void;
  onNavigateTo: (sectionId: string) => void;
  lang: 'ar' | 'en';
}

export const BeautyClinicSection: React.FC<BeautyClinicSectionProps> = ({ onNavigateTo, lang }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const copy = lang === 'ar'
    ? 'نقدم عناية طبية متخصصة تجمع بين الخبرة والتقنيات الحديثة ضمن تجربة هادئة وواضحة، تبدأ باستشارة دقيقة وخطة تناسب احتياجك.'
    : 'We bring medical expertise and modern technology together in a calm, clear experience that starts with careful consultation and a plan shaped around you.';

  useGSAP(() => {
    gsap.set('.about-media', { opacity: 1, scale: 1 });
    gsap.set('.about-word', { opacity: 1 });

    if (reduceMotion) {
      return;
    }

    gsap.fromTo('.about-media',
      { opacity: 0.72, scale: 0.92 },
      {
        opacity: 1,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          end: 'center 48%',
          scrub: 0.7,
        },
      },
    );

    gsap.fromTo('.about-word',
      { opacity: 0.2 },
      {
        opacity: 1,
        stagger: 0.035,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-copy',
          start: 'top 84%',
          end: 'bottom 52%',
          scrub: true,
        },
      },
    );

    return () => {
      gsap.set('.about-media', { opacity: 1, scale: 1 });
      gsap.set('.about-word', { opacity: 1 });
    };
  }, { scope: sectionRef, dependencies: [reduceMotion, lang], revertOnUpdate: true });

  return (
    <section ref={sectionRef} id="clinic" className="bg-[#F8F4EF] py-20 sm:py-24 lg:py-28">
      <div className="editorial-shell grid gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-24">
        <Reveal className="about-media relative min-h-[24rem] sm:min-h-[30rem]">
          <div className="absolute start-0 top-[3%] h-[67%] w-[58%] bg-[#30353a]" />
          <div className="absolute bottom-0 start-[-5vw] h-[65%] w-[38%] bg-[#a58c7f]" />
          <div className="media-frame absolute end-[3%] top-[16%] h-[57%] w-[72%]">
            <img src={doctorConsult} alt="استشارة طبية في عيادات تاليا" />
          </div>
          <div className="media-frame absolute bottom-0 end-[14%] h-[43%] w-[53%] border-[0.55rem] border-[#F8F4EF]">
            <img src={clinicHero} alt="إحدى غرف عيادات تاليا" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="max-w-lg lg:justify-self-end">
          <h2 className="font-display text-[clamp(2.5rem,4vw,4.25rem)] font-medium leading-[1.08]">
            {lang === 'ar' ? 'عن عيادات تاليا' : 'About Talia Clinics'}
          </h2>
          <p className="about-copy mt-6 text-[clamp(1rem,1.45vw,1.25rem)] leading-[2] text-[#746e68]">
            {copy.split(' ').map((word, index) => (
              <React.Fragment key={`${word}-${index}`}>
                <span className="about-word inline">{word}</span>{' '}
              </React.Fragment>
            ))}
          </p>
          <button onClick={() => onNavigateTo('ai-advisor')} className="editorial-link pressable mt-7">
            <span>{lang === 'ar' ? 'اسألي المستشار الذكي' : 'Ask the AI advisor'}</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
