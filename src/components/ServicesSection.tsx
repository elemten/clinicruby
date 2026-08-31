import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Calendar, Check, Clock, Search, X } from 'lucide-react';
import { Service } from '../types';
import { SERVICES } from '../data/clinicData';
import { backdrop, EASE_DRAWER, EASE_OUT, modalPanel } from '../lib/motion';
import { Reveal } from './Reveal';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import {
  serviceBodyApproved,
  serviceDentalApproved,
  serviceLaserApproved,
  serviceSkinApproved,
} from '../assets/images';

interface ServicesSectionProps {
  onSelectServiceToBook: (service: Service) => void;
  externalSearchQuery?: string;
}

const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'skin', label: 'العناية بالبشرة' },
  { id: 'laser', label: 'الليزر' },
  { id: 'dental', label: 'تجميل الأسنان' },
  { id: 'body', label: 'نحت القوام' },
  { id: 'hair', label: 'العناية بالشعر' },
];

const featuredServices = [
  { service: SERVICES.find((service) => service.id === 's-hydrafacial')!, title: 'العناية بالبشرة', image: serviceSkinApproved },
  { service: SERVICES.find((service) => service.id === 's-laser-fullbody')!, title: 'الليزر', image: serviceLaserApproved },
  { service: SERVICES.find((service) => service.id === 's-zoom-whitening')!, title: 'تجميل الأسنان', image: serviceDentalApproved },
  { service: SERVICES.find((service) => service.id === 's-coolsculpting')!, title: 'نحت القوام', image: serviceBodyApproved },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceToBook,
  externalSearchQuery = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState(externalSearchQuery);
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [activeService, setActiveService] = useState<Service | null>(null);
  const explorerRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!externalSearchQuery) return;
    setSearchTerm(externalSearchQuery);
    setIsExplorerOpen(true);
  }, [externalSearchQuery]);

  useDialogAccessibility(isExplorerOpen && !activeService, explorerRef, () => setIsExplorerOpen(false));
  useDialogAccessibility(Boolean(activeService), detailRef, () => setActiveService(null));

  const filteredServices = useMemo(() => SERVICES.filter((service) => {
    const categoryMatches = selectedCategory === 'all' || service.category === selectedCategory;
    const query = searchTerm.trim().toLowerCase();
    const searchMatches = !query || [service.title, service.description, service.categoryLabel]
      .some((value) => value.toLowerCase().includes(query));
    return categoryMatches && searchMatches;
  }), [selectedCategory, searchTerm]);

  const openBooking = (service: Service) => {
    setActiveService(null);
    setIsExplorerOpen(false);
    onSelectServiceToBook(service);
  };

  return (
    <section id="services" className="bg-[#FFFDF9] py-20 sm:py-24 lg:py-28">
      <div className="editorial-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-[clamp(2.35rem,3.5vw,3.5rem)] font-medium">خدماتنا</h2>
          <span className="mx-auto mt-4 block h-px w-10 bg-[#e6a17c]" />
        </Reveal>

        <div className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar md:mx-0 md:grid md:grid-cols-4 md:gap-7 md:overflow-visible md:px-0 lg:mt-16">
          {featuredServices.map(({ service, title, image }, index) => (
            <Reveal key={service.id} delay={index * 0.055} className="w-[72vw] shrink-0 snap-center sm:w-[48vw] md:w-auto">
              <article>
                <button onClick={() => setActiveService(service)} className="media-frame pressable block aspect-[4/5] w-full text-start">
                  <img src={image} alt={title} />
                </button>
                <div className="pt-5 text-center">
                  <h3 className="font-display text-[1.65rem] leading-snug">{title}</h3>
                  <button onClick={() => setActiveService(service)} className="pressable mt-1 inline-flex min-h-11 items-center gap-2 text-[0.68rem] font-medium text-[#b97859]">
                    <span>اكتشفي المزيد</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button onClick={() => setIsExplorerOpen(true)} className="editorial-link pressable">
            <Search className="h-4 w-4" />
            <span>استعرضي جميع الخدمات</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExplorerOpen && (
          <motion.div
            className="fixed inset-0 z-[60] overlay-backdrop"
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22, ease: EASE_OUT }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setIsExplorerOpen(false); }}
          >
            <motion.aside
              ref={explorerRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="دليل خدمات عيادات تاليا"
              initial={{ transform: reduceMotion ? 'translateX(0)' : 'translateX(100%)' }}
              animate={{ transform: 'translateX(0)' }}
              exit={{ transform: reduceMotion ? 'translateX(0)' : 'translateX(100%)' }}
              transition={{ duration: reduceMotion ? 0.2 : 0.28, ease: EASE_DRAWER }}
              className="ms-auto flex h-full w-full max-w-3xl flex-col bg-[#F8F4EF] shadow-2xl"
              data-motion="transform"
            >
              <header className="shrink-0 border-b hairline px-4 py-4 sm:px-7 sm:py-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[0.65rem] text-[#b97859]">دليل العلاجات</span>
                    <h2 className="font-display text-3xl sm:text-4xl">اكتشفي خدماتنا</h2>
                  </div>
                  <button onClick={() => setIsExplorerOpen(false)} className="pressable tap-target flex items-center justify-center" aria-label="إغلاق دليل الخدمات">
                    <X className="h-6 w-6 stroke-[1.4]" />
                  </button>
                </div>
                <div className="relative mt-4">
                  <Search className="absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#746e68]" />
                  <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="ابحثي عن خدمة أو علاج..." className="editorial-field pe-11" autoFocus />
                </div>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`pressable tap-target shrink-0 rounded-full border px-4 text-xs ${selectedCategory === category.id ? 'border-[#e6a17c] bg-[#e6a17c] text-[#292724]' : 'hairline bg-transparent text-[#746e68]'}`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </header>

              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-2 sm:px-7">
                {filteredServices.length ? filteredServices.map((service) => (
                  <article key={service.id} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b hairline py-5 sm:grid-cols-[8.5rem_1fr]">
                    <button onClick={() => setActiveService(service)} className="media-frame pressable aspect-square">
                      <img src={service.image} alt={service.title} referrerPolicy="no-referrer" />
                    </button>
                    <div className="flex min-w-0 flex-col justify-between gap-3">
                      <div>
                        <span className="text-[0.65rem] text-[#b97859]">{service.categoryLabel} · {service.duration}</span>
                        <h3 className="mt-1 font-display text-xl leading-snug sm:text-2xl">{service.title}</h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#746e68]">{service.description}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm font-bold">{service.price} ر.س</span>
                        <div className="flex items-center gap-3">
                          <button onClick={() => setActiveService(service)} className="editorial-link pressable">التفاصيل</button>
                          <button onClick={() => openBooking(service)} className="editorial-button pressable min-h-11 px-4 py-2 text-xs">احجزي</button>
                        </div>
                      </div>
                    </div>
                  </article>
                )) : (
                  <div className="py-20 text-center">
                    <h3 className="font-display text-3xl">لا توجد نتائج مطابقة</h3>
                    <p className="mt-2 text-sm text-[#746e68]">جرّبي كلمة بحث أخرى أو اختاري جميع الخدمات.</p>
                    <button onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }} className="editorial-link pressable mt-4">إعادة التصفية</button>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeService && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 overlay-backdrop sm:p-6"
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveService(null); }}
          >
            <motion.article
              ref={detailRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-detail-title"
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: reduceMotion ? 0.2 : 0.25, ease: EASE_OUT }}
              className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto bg-[#FFFDF9] soft-shadow"
              data-motion="transform"
            >
              <div className="grid md:grid-cols-[0.85fr_1.15fr]">
                <div className="media-frame min-h-64 md:min-h-[36rem]">
                  <img src={activeService.image} alt={activeService.title} referrerPolicy="no-referrer" />
                </div>
                <div className="relative flex flex-col justify-center p-6 sm:p-10">
                  <button onClick={() => setActiveService(null)} className="pressable tap-target absolute end-3 top-3 flex items-center justify-center" aria-label="إغلاق تفاصيل الخدمة"><X className="h-5 w-5" /></button>
                  <span className="editorial-kicker">{activeService.categoryLabel}</span>
                  <h2 id="service-detail-title" className="mt-4 font-display text-4xl leading-tight">{activeService.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#746e68]">{activeService.description}</p>
                  <ul className="mt-6 border-y hairline py-4">
                    {activeService.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 py-1.5 text-xs text-[#5f5953]"><Check className="h-4 w-4 text-[#b97859]" />{feature}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center gap-2 text-xs text-[#746e68]"><Clock className="h-4 w-4" />{activeService.duration}</div>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
                    <div><span className="font-display text-4xl text-[#b97859]">{activeService.price}</span><span className="ms-2 text-sm">ر.س</span></div>
                    <button onClick={() => openBooking(activeService)} className="editorial-button pressable"><Calendar className="h-4 w-4" />احجزي الخدمة</button>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
