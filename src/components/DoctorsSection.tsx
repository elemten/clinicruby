import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Calendar, Instagram, MessageCircle, Star, Stethoscope, X } from 'lucide-react';
import { DOCTORS, SERVICES } from '../data/clinicData';
import { Doctor } from '../types';
import { backdrop, EASE_OUT, modalPanel } from '../lib/motion';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import { Reveal } from './Reveal';
import { gsap, useGSAP } from '../lib/gsap';
import { clinicHero } from '../assets/images';

interface DoctorsSectionProps {
  onSelectDoctorToBook: (doctor: Doctor) => void;
}

const FEATURED_DOCTORS = DOCTORS.slice(0, 3);

const wa = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onSelectDoctorToBook }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useDialogAccessibility(Boolean(selectedDoctor), dialogRef, () => setSelectedDoctor(null));

  useGSAP(() => {
    const media = gsap.utils.toArray<HTMLElement>('.doctor-media');
    gsap.set(media, { opacity: 1, scale: 1, filter: 'saturate(1)' });

    if (reduceMotion) {
      return;
    }

    media.forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0.48, scale: 0.88, filter: 'saturate(0.72)' },
        {
          opacity: 1,
          scale: 1,
          filter: 'saturate(1)',
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            end: 'center 62%',
            scrub: 0.65,
          },
        },
      );
    });

    return () => {
      gsap.set(media, { opacity: 1, scale: 1, filter: 'saturate(1)' });
    };
  }, { scope: sectionRef, dependencies: [reduceMotion], revertOnUpdate: true });

  const doctorServices = (doctor: Doctor) => SERVICES.filter((service) => doctor.serviceIds.includes(service.id));

  return (
    <section ref={sectionRef} id="doctors" className="relative overflow-hidden bg-[#90776b] py-20 text-white sm:py-24 lg:py-28">
      <img src={clinicHero} alt="" className="absolute inset-0 h-full w-full object-cover object-center opacity-35 blur-[1.5px]" />
      <div className="absolute inset-0 bg-[#70594f]/72" />
      <div className="editorial-shell relative">
        <Reveal className="text-center">
          <h2 className="font-display text-[clamp(2.4rem,3.5vw,3.5rem)] font-medium">فريقنا الطبي</h2>
          <span className="mx-auto mt-4 block h-px w-10 bg-[#f2d6c6]" />
        </Reveal>

        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-3 no-scrollbar md:mx-auto md:grid md:max-w-4xl md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0 lg:mt-14">
          {FEATURED_DOCTORS.map((doctor, index) => (
            <Reveal key={doctor.id} delay={index * 0.055} className="w-[72vw] shrink-0 snap-center sm:w-[46vw] md:w-auto">
              <button onClick={() => setSelectedDoctor(doctor)} className="pressable block w-full text-start">
                <span className="doctor-media media-frame relative block aspect-square overflow-hidden bg-[#d7c7bd]">
                  <img src={doctor.image} alt={doctor.name} referrerPolicy="no-referrer" />
                  <span className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#292724]/55 text-white backdrop-blur-md">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </span>
                <span className="block pt-4">
                  <span className="block font-display text-[1.55rem] leading-snug">{doctor.name}</span>
                  <span className="mt-1 block text-[0.68rem] leading-5 text-white/68">{doctor.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 overlay-backdrop sm:p-6"
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDoctor(null); }}
          >
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="doctor-detail-title"
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: reduceMotion ? 0.2 : 0.25, ease: EASE_OUT }}
              className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-[#FFFDF9] text-[#292724] soft-shadow"
              data-motion="transform"
            >
              <div className="grid md:grid-cols-[0.85fr_1.15fr]">
                <div className="media-frame min-h-64 md:min-h-[38rem]">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} referrerPolicy="no-referrer" />
                </div>

                <div className="relative flex flex-col justify-center p-6 sm:p-10">
                  <button onClick={() => setSelectedDoctor(null)} className="pressable tap-target absolute end-3 top-3 flex items-center justify-center" aria-label="إغلاق ملف الطبيب"><X className="h-5 w-5" /></button>

                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1 text-[#b97859]">
                      <Star className="h-4 w-4 fill-current stroke-0" />
                      {selectedDoctor.rating}
                    </span>
                    <span className="text-[#746e68]">{selectedDoctor.reviewCount} تقييم</span>
                  </div>

                  <h2 id="doctor-detail-title" className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{selectedDoctor.name}</h2>
                  <p className="mt-2 text-sm text-[#b97859]">{selectedDoctor.title}</p>
                  <p className="mt-4 text-sm leading-7 text-[#746e68]">{selectedDoctor.bio}</p>

                  <div className="mt-6 border-y hairline py-5">
                    <span className="text-xs font-bold">التخصص والخدمات</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {doctorServices(selectedDoctor).slice(0, 5).map((service) => (
                        <span key={service.id} className="rounded-full border hairline bg-[#F8F4EF] px-4 py-1.5 text-[0.7rem] text-[#5f5953]">
                          {service.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-5">
                    <div className="border-s border-[#e6a17c] ps-4">
                      <dt className="flex items-center gap-2 text-xs text-[#746e68]"><Stethoscope className="h-4 w-4 text-[#b97859]" />سنوات الخبرة</dt>
                      <dd className="mt-1 font-display text-3xl text-[#292724]">{selectedDoctor.experienceYears} سنة</dd>
                    </div>
                    <div className="border-s border-[#e6a17c] ps-4">
                      <dt className="flex items-center gap-2 text-xs text-[#746e68]"><MessageCircle className="h-4 w-4 text-[#b97859]" />الاختصاص</dt>
                      <dd className="mt-1 text-sm font-bold text-[#292724]">{selectedDoctor.specialty}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <div className="border hairline bg-[#F8F4EF] p-4">
                      <span className="block text-xs font-bold">واتساب وحسابات التواصل</span>
                      <div className="mt-3 flex gap-2">
                        <a href={wa(selectedDoctor.whatsapp)} target="_blank" rel="noopener noreferrer" className="editorial-button editorial-button-dark pressable flex-1">
                          <MessageCircle className="h-4 w-4" />
                          واتساب
                        </a>
                        {selectedDoctor.instagram && (
                          <a
                            href={`https://instagram.com/${selectedDoctor.instagram.replace(/^@/, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-button editorial-button-dark pressable flex-1"
                          >
                            <Instagram className="h-4 w-4" />
                            انستقرام
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="border border-[#e6a17c]/70 bg-[#fdf3ec] p-4">
                      <span className="block text-xs font-bold text-[#b97859]">استشيري هذا الطبيب</span>
                      <p className="mt-2 line-clamp-2 text-[0.7rem] leading-5 text-[#746e68]">احجزي موعداً مباشراً مع {selectedDoctor.name} اليوم.</p>
                      <button
                        onClick={() => {
                          setSelectedDoctor(null);
                          onSelectDoctorToBook(selectedDoctor);
                        }}
                        className="editorial-button pressable mt-3 w-full"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>احجزي مع الطبيب</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
