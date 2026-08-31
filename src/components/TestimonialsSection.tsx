import React, { useRef } from 'react';
import { BadgeCheck, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';
import { Reveal } from './Reveal';

const ReviewCard: React.FC<{ index: number }> = ({ index }) => {
  const review = PATIENT_REVIEWS[index];
  return (
    <article className="flex h-full w-[20rem] flex-col border border-white/10 bg-white/[0.04] p-6 sm:w-[23rem]">
      <div className="flex items-center justify-between">
        <div className="flex gap-1 text-[#e6a17c]">
          {Array.from({ length: review.rating }).map((_, starIndex) => (
            <Star key={starIndex} className="h-4 w-4 fill-current stroke-0" />
          ))}
        </div>
        <span className="flex items-center gap-1 text-[0.6rem] font-medium text-white/45">
          <BadgeCheck className="h-3.5 w-3.5" />
          توثيق العميلة
        </span>
      </div>
      <blockquote className="mt-5 line-clamp-3 text-sm leading-7 text-white/82">
        “{review.comment}”
      </blockquote>
      <figcaption className="mt-auto border-t border-white/10 pt-5">
        <strong className="font-display text-xl text-[#f2d6c6]">{review.patientName}</strong>
        <span className="mt-1 block text-xs text-white/50">{review.serviceName} · {review.doctorName}</span>
        <span className="mt-1 block text-[0.65rem] text-white/35">{review.date}</span>
      </figcaption>
    </article>
  );
};

export const TestimonialsSection: React.FC = () => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const isRtl = getComputedStyle(row).direction === 'rtl';
    const step = (isRtl ? -1 : 1) * direction * 380;
    row.scrollBy({ left: step, behavior: 'smooth' });
  };

  return (
    <section className="overflow-hidden bg-[#292724] py-20 text-white sm:py-28">
      <div className="editorial-shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="relative max-w-xl">
            <Quote className="absolute -start-12 -top-10 h-24 w-24 rotate-180 stroke-[0.6] text-white/8" />
            <span className="text-xs tracking-[0.14em] text-[#e6a17c]">تجارب مراجعينا</span>
            <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">ثقة تُبنى بالتفاصيل</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="pressable tap-target flex items-center justify-center rounded-full border border-white/15" aria-label="مراجعات سابقة">
              <ChevronRight className="h-5 w-5" />
            </button>
            <button onClick={() => scroll(1)} className="pressable tap-target flex items-center justify-center rounded-full border border-white/15" aria-label="مراجعات لاحقة">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.05}>
          <div ref={rowRef} className="scroll-row no-scrollbar">
            {PATIENT_REVIEWS.map((review, index) => (
              <ReviewCard key={review.id} index={index} />
            ))}
            <div className="flex w-[16rem] shrink-0 flex-col items-center justify-center gap-3 border border-dashed border-white/15 p-6 text-center">
              <p className="font-display text-2xl text-white/75">شاركي تجربتك</p>
              <a
                href="https://wa.me/966501234567?text=مرحباً عيادات تاليا، أود مشاركة تجربتي"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#e6a17c] underline underline-offset-4"
              >
                راسلينا الآن
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};