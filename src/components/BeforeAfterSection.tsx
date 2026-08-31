import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { Calendar, Cpu, Stethoscope, Timer, X } from 'lucide-react';
import { BEFORE_AFTER_ITEMS, SERVICES } from '../data/clinicData';
import { BeforeAfterItem, Service } from '../types';
import { backdrop, EASE_OUT, modalPanel } from '../lib/motion';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import { Reveal } from './Reveal';

interface BeforeAfterSectionProps {
  onSelectServiceToBook: (service: Service) => void;
}

const CompareSlider: React.FC<{ before: string; after: string; title: string }> = ({ before, after, title }) => {
  const position = useMotionValue(50);
  const clipPath = useTransform(position, (value) => `inset(0 ${100 - value}% 0 0)`);
  const dividerPosition = useTransform(position, (value) => `${value}%`);

  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden bg-[#d8ccc4] sm:aspect-[16/10]">
      <img src={after} alt={`بعد: ${title}`} referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover pointer-events-none" />
      <motion.img src={before} alt={`قبل: ${title}`} referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover pointer-events-none" style={{ clipPath }} />
      <span className="absolute end-4 top-4 bg-[#292724]/75 px-3 py-1.5 text-xs text-white backdrop-blur-md">قبل</span>
      <span className="absolute start-4 top-4 bg-[#FFFDF9]/85 px-3 py-1.5 text-xs text-[#292724] backdrop-blur-md">بعد</span>
      <motion.div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,.08)]" style={{ left: dividerPosition }}>
        <span className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFDF9] font-display text-xl text-[#b97859] shadow-lg">↔</span>
      </motion.div>
      <input
        type="range"
        min="0"
        max="100"
        defaultValue="50"
        onChange={(event) => position.set(Number(event.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label="اسحبي للمقارنة بين قبل وبعد"
      />
    </div>
  );
};

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ onSelectServiceToBook }) => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [detailItem, setDetailItem] = useState<BeforeAfterItem | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const currentItem = BEFORE_AFTER_ITEMS[activeItemIndex];

  useDialogAccessibility(Boolean(detailItem), detailRef, () => setDetailItem(null));

  const selectItem = (index: number) => setActiveItemIndex(index);
  const detailService = detailItem
    ? SERVICES.find((service) => service.id === detailItem.serviceId)
    : null;

  return (
    <section id="before-after" className="editorial-section bg-[#F8F4EF]">
      <div className="editorial-shell">
        <Reveal className="grid gap-8 lg:grid-cols-[0.65fr_0.35fr] lg:items-end">
          <div>
            <span className="editorial-kicker">نتائج حقيقية</span>
            <h2 className="editorial-title mt-4">قبل وبعد العلاج</h2>
          </div>
          <p className="editorial-copy">نتائج موثقة لبرامج علاجية مخصصة. اسحبي الخط للمقارنة، واضغطي على أي نتيجة لمعرفة تفاصيلها الكاملة.</p>
        </Reveal>

        <div className="mt-8 flex gap-6 overflow-x-auto border-b hairline no-scrollbar">
          {BEFORE_AFTER_ITEMS.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                selectItem(index);
                setDetailItem(item);
              }}
              className={`pressable tap-target shrink-0 border-b-2 px-1 text-sm ${activeItemIndex === index ? 'border-[#b97859] text-[#292724]' : 'border-transparent text-[#746e68]'}`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <Reveal className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <CompareSlider before={currentItem.beforeImage} after={currentItem.afterImage} title={currentItem.title} />

          <div>
            <span className="text-xs text-[#b97859]">{currentItem.category}</span>
            <h3 className="mt-3 font-display text-4xl leading-tight">{currentItem.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#746e68]">{currentItem.description}</p>
            <dl className="mt-7 border-y hairline">
              <div className="flex items-center justify-between py-4 text-sm"><dt>عدد الجلسات</dt><dd className="font-display text-2xl text-[#b97859]">{currentItem.sessionsCount}</dd></div>
            </dl>
            <button onClick={() => setDetailItem(currentItem)} className="editorial-button pressable mt-6">
              <Calendar className="h-4 w-4" />
              <span>تفاصيل النتيجة الكاملة</span>
            </button>
            <p className="mt-4 text-xs text-[#8b817a]">النتائج تختلف من شخص لآخر ويحدد الطبيب الخطة المناسبة بعد التقييم.</p>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {detailItem && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 overlay-backdrop sm:p-6"
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setDetailItem(null); }}
          >
            <motion.div
              ref={detailRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ba-detail-title"
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: reduceMotion ? 0.2 : 0.25, ease: EASE_OUT }}
              className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-[#FFFDF9] soft-shadow"
              data-motion="transform"
            >
              <div className="relative">
                <button onClick={() => setDetailItem(null)} className="pressable tap-target absolute end-3 top-3 z-10 flex items-center justify-center rounded-full bg-[#292724]/60 text-white backdrop-blur-md" aria-label="إغلاق تفاصيل النتيجة"><X className="h-5 w-5" /></button>
                <CompareSlider before={detailItem.beforeImage} after={detailItem.afterImage} title={detailItem.title} />
              </div>

              <div className="p-6 sm:p-9">
                <span className="text-xs text-[#b97859]">{detailItem.category}</span>
                <h3 id="ba-detail-title" className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{detailItem.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#746e68]">{detailItem.description}</p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="border hairline bg-[#F8F4EF] p-5">
                    <span className="flex items-center gap-2 text-xs text-[#b97859]"><Stethoscope className="h-4 w-4" />الطبيب المعالج</span>
                    <p className="mt-2 font-display text-2xl">{detailItem.doctorName}</p>
                    <p className="mt-1 text-xs text-[#746e68]">أشرف على هذه الحالة بنفسه</p>
                  </div>
                  <div className="border hairline bg-[#F8F4EF] p-5">
                    <span className="flex items-center gap-2 text-xs text-[#b97859]"><Cpu className="h-4 w-4" />الجهاز والتقنية</span>
                    <p className="mt-2 font-display text-2xl">{detailItem.deviceName}</p>
                    <p className="mt-1 text-xs text-[#746e68]">نوع الإجراء: {detailItem.procedureType}</p>
                  </div>
                  <div className="border hairline bg-[#F8F4EF] p-5">
                    <span className="flex items-center gap-2 text-xs text-[#b97859]"><Timer className="h-4 w-4" />مدة بقاء النتيجة</span>
                    <p className="mt-2 font-display text-2xl">{detailItem.resultsDuration}</p>
                    <p className="mt-1 text-xs text-[#746e68]">حسب بروتوكول الصيانة المعتمد</p>
                  </div>
                  <div className="border hairline bg-[#F8F4EF] p-5">
                    <span className="flex items-center gap-2 text-xs text-[#b97859]"><Calendar className="h-4 w-4" />عدد الجلسات</span>
                    <p className="mt-2 font-display text-2xl">{detailItem.sessionsCount}</p>
                    <p className="mt-1 text-xs text-[#746e68]">ضمن الخطة المخصصة للحالة</p>
                  </div>
                </div>

                <blockquote className="mt-7 border-s-2 border-[#e6a17c] ps-5">
                  <p className="font-display text-xl leading-relaxed text-[#292724]">“{detailItem.clientComment}”</p>
                  <footer className="mt-3 text-xs text-[#746e68]">تعليق موثّق من عميلة أجرت هذا العلاج</footer>
                </blockquote>

                {detailService && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t hairline pt-6">
                    <div>
                      <span className="block text-xs text-[#746e68]">الخدمة المرتبطة بهذه النتيجة</span>
                      <span className="mt-1 block font-display text-2xl">{detailService.title}</span>
                    </div>
                    <button onClick={() => onSelectServiceToBook(detailService)} className="editorial-button pressable">
                      <Calendar className="h-4 w-4" />
                      <span>احجزي نفس العلاج</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};