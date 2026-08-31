import React from 'react';
import { Marquee } from './Marquee';
import { Reveal } from './Reveal';

interface WhatWeDoSectionProps {
  lang: 'ar' | 'en';
}

const SkinLiftIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
    <path d="M41 21c-8 8-12 19-10 31 1 6-7 10-10 16-2 4 3 7 9 8 0 16 9 25 24 27 11 2 20-1 27-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M38 45c5 4 11 5 16 2M41 44c0 4 2 7 5 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M47 67c13 1 23-3 31-12M48 76c16 1 28-5 37-17M53 86c14-1 25-7 33-17" stroke="#E6A17C" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
    <path d="m91 66 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" stroke="#E6A17C" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

const ContourIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
    <path d="M36 18c7 15 8 28 3 43-4 14-7 28-1 42M84 18c-7 15-8 28-3 43 4 14 7 28 1 42" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M40 55c11 6 29 6 40 0M39 66c13 7 29 7 42 0M43 76c9 5 25 5 34 0" stroke="#E6A17C" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
    <path d="M44 79c4 9 6 16 7 23h18c1-7 3-14 7-23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m28 62 7-4M92 62l-7-4" stroke="#E6A17C" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DermatologyIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
    <rect x="27" y="20" width="66" height="80" rx="3" stroke="currentColor" strokeWidth="2.2" />
    <path d="M40 20v80M80 20v80" stroke="#E6A17C" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="60" cy="47" r="11" fill="#F2D6C6" stroke="currentColor" strokeWidth="2" />
    <circle cx="60" cy="74" r="11" fill="#F2D6C6" stroke="currentColor" strokeWidth="2" />
    <path d="M48 60h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const HairIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
    <path d="M60 24c-12 2-20 10-22 24-1 10-6 17-14 22 8 0 13-2 17-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M60 24c12 2 20 10 22 24 1 10 6 17 14 22-8 0-13-2-17-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M60 24c0 12-1 20-4 25 4-3 8-4 13-2M54 55c5 3 11 3 16 0 0 8 1 15 4 20" stroke="#E6A17C" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
    <path d="M38 70c5 9 12 14 22 16M82 70c-5 9-12 14-22 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ lang }) => {
  const specialties = [
    {
      id: 'skin',
      title: lang === 'ar' ? 'العناية بالبشرة وشد الوجه' : 'Skin care & lifting',
      copy: lang === 'ar'
        ? 'تقنيات متقدمة للعناية بنضارة البشرة وتحسين الملمس.'
        : 'Advanced care for radiance, texture and a firmer-looking complexion.',
      icon: SkinLiftIcon,
    },
    {
      id: 'body',
      title: lang === 'ar' ? 'نحت القوام وتكسير الدهون' : 'Body contouring',
      copy: lang === 'ar'
        ? 'جلسات لتنسيق القوام بتقنيات غير جراحية وبدون توقف.'
        : 'Non-surgical contouring and targeted fat-freezing plans.',
      icon: ContourIcon,
    },
    {
      id: 'derm',
      title: lang === 'ar' ? 'الجلدية والتجميل' : 'Dermatology & aesthetics',
      copy: lang === 'ar'
        ? 'برامج متخصصة تجمع التشخيص الدقيق والتقنيات الحديثة.'
        : 'Specialist programs combining careful assessment and modern technology.',
      icon: DermatologyIcon,
    },
    {
      id: 'hair',
      title: lang === 'ar' ? 'العناية بالشعر وزراعته' : 'Hair care & restoration',
      copy: lang === 'ar'
        ? 'علاج تساقط الشعر وتقوية البصيلات بجلسات البلازما.'
        : 'PRP-driven hair restoration and follicle strengthening.',
      icon: HairIcon,
    },
    {
      id: 'laser',
      title: lang === 'ar' ? 'إزالة الشعر بالليزر' : 'Laser hair removal',
      copy: lang === 'ar'
        ? 'أجهزة كانديلا الأصلية مع نظام تبريد مريح.'
        : 'Original Candela devices with a cooling system for comfort.',
      icon: SkinLiftIcon,
    },
    {
      id: 'dental',
      title: lang === 'ar' ? 'تجميل الأسنان والابتسامة' : 'Dental & smile design',
      copy: lang === 'ar'
        ? 'ابتسامة هوليود والتبييض بالليزر الزووم 4.'
        : 'Hollywood smiles and Philips Zoom laser whitening.',
      icon: DermatologyIcon,
    },
  ];

  return (
    <section id="what-we-do" className="overflow-hidden bg-[#FFFDF9] py-[clamp(4.5rem,8vw,7rem)]">
      <div className="editorial-shell">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] text-[#292724]">
            {lang === 'ar' ? 'أبرز تخصصاتنا' : 'Our key specialties'}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#8d8780] sm:text-base sm:leading-8">
            {lang === 'ar'
              ? 'مجموعة متكاملة من العلاجات التجميلية والجلدية ننقلك بينها بسلاسة حسب احتياجك.'
              : 'A considered range of dermatology, aesthetic and body-contouring treatments, moving with you as your needs change.'}
          </p>
        </Reveal>
      </div>

      <div className="edge-fade mt-16 lg:mt-20" style={{ '--fade-color': '#FFFDF9' } as React.CSSProperties}>
        <Marquee duration={46} ariaLabel={lang === 'ar' ? 'أبرز تخصصات عيادات تاليا' : 'Talia key specialties'}>
          {specialties.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex w-max items-center gap-5 rounded-full border hairline bg-[#F8F4EF] px-7 py-4 sm:px-9"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f2d6c6]/55 text-[#9e6248]">
                  <Icon className="h-9 w-9" />
                </span>
                <span className="max-w-[17rem]">
                  <span className="block font-display text-[1.4rem] leading-snug text-[#292724]">{item.title}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#746e68]">{item.copy}</span>
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
};