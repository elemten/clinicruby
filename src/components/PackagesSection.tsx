import React from 'react';
import { ArrowLeft, Check, MessageCircle, Sparkles } from 'lucide-react';
import { CLINIC_PACKAGES } from '../data/clinicData';
import { Reveal } from './Reveal';

const WHATSAPP = '966501234567';

export const PackagesSection: React.FC = () => {
  return (
    <section id="packages" className="bg-[#F8F4EF] py-[clamp(4.5rem,8vw,7rem)]">
      <div className="editorial-shell">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] text-[#292724]">
            باقات اشتراك للعيادة
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#746e68] sm:text-base">
            خطط اشتراك شهرية وفصلية وسنوية توفر عليك الحجز المنفرد، وتُعد خصيصاً لاحتياجك.
            وإذا لم تكوني متأكدة من أنسب باقة، دعّي المستشار الذكي يختار لك.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-center">
          {CLINIC_PACKAGES.map((pkg, index) => {
            const featured = pkg.popular;
            return (
              <Reveal
                key={pkg.id}
                delay={index * 0.07}
                className={featured ? 'lg:-my-4' : ''}
              >
                <article
                  className={`flex h-full flex-col border p-7 sm:p-8 ${
                    featured
                      ? 'border-[#292724] bg-[#292724] text-white soft-shadow'
                      : 'hairline bg-[#FFFDF9] text-[#292724]'
                  }`}
                >
                  {featured && (
                    <span className="mb-5 inline-flex w-max items-center gap-2 rounded-full bg-[#e6a17c] px-4 py-1.5 text-[0.65rem] font-bold text-[#292724]">
                      <Sparkles className="h-3.5 w-3.5" />
                      الأكثر اختياراً
                    </span>
                  )}
                  <span className={`text-xs font-medium ${featured ? 'text-[#f2d6c6]' : 'text-[#b97859]'}`}>
                    {pkg.tagline}
                  </span>
                  <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{pkg.name}</h3>
                  <p className={`mt-4 text-sm leading-7 ${featured ? 'text-white/70' : 'text-[#746e68]'}`}>
                    {pkg.description}
                  </p>

                  <div className="mt-7 flex items-end justify-between gap-4">
                    <div>
                      <span className="block font-display text-5xl">{pkg.price}</span>
                      <span className={`mt-1 block text-xs ${featured ? 'text-white/60' : 'text-[#746e68]'}`}>
                        ر.س {pkg.period}
                      </span>
                    </div>
                    <span className={`text-[0.7rem] font-medium ${featured ? 'text-[#f2d6c6]' : 'text-[#b97859]'}`}>
                      {pkg.savings}
                    </span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3 border-t py-5 text-sm">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? 'text-[#e6a17c]' : 'text-[#b97859]'}`} />
                        <span className={featured ? 'text-white/82' : 'text-[#5f5953]'}>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`مرحباً عيادات تاليا، أرغب بالاشتراك في ${pkg.name} بسعر ${pkg.price} ر.س ${pkg.period}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`editorial-button pressable w-full ${featured ? 'editorial-button' : 'editorial-button-dark'}`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>اشتركي عبر واتساب</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <p className="flex items-center gap-2 text-xs text-[#746e68]">
            <ArrowLeft className="h-3.5 w-3.5" />
            لست متأكدة من أنسب باقة؟
            <a href="#ai-advisor" className="editorial-link pressable ps-1">اطلبي من المستشار الذكي</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};