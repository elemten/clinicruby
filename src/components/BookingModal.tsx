import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, CheckCircle, ChevronLeft, ChevronRight, Clock, MapPin, Phone, Share2, User, X } from 'lucide-react';
import { Appointment, Branch, Doctor, Service } from '../types';
import { BRANCHES, DOCTORS, SERVICES } from '../data/clinicData';
import { backdrop, EASE_OUT, modalPanel } from '../lib/motion';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: Service | null;
  preSelectedDoctor?: Doctor | null;
  onBookingConfirmed: (newAppt: Appointment) => void;
}

const timeSlots = ['10:30 صباحاً', '11:00 صباحاً', '12:30 ظهرًا', '02:00 مساءً', '04:30 مساءً', '05:00 مساءً', '06:30 مساءً', '08:00 مساءً', '09:15 مساءً'];

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, preSelectedService, preSelectedDoctor, onBookingConfirmed }) => {
  const [step, setStep] = useState(1);
  const [stepDirection, setStepDirection] = useState(1);
  const [selectedBranch, setSelectedBranch] = useState<Branch>(BRANCHES[0]);
  const [selectedService, setSelectedService] = useState<Service>(preSelectedService || SERVICES[0]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(preSelectedDoctor || DOCTORS[0]);
  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('04:30 مساءً');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientNotes, setPatientNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastSelectionRef = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    if (preSelectedService && lastSelectionRef.current !== `s:${preSelectedService.id}`) {
      lastSelectionRef.current = `s:${preSelectedService.id}`;
      setSelectedService(preSelectedService);
      setStep(2);
    } else if (preSelectedDoctor && lastSelectionRef.current !== `d:${preSelectedDoctor.id}`) {
      lastSelectionRef.current = `d:${preSelectedDoctor.id}`;
      setSelectedDoctor(preSelectedDoctor);
      setStep(3);
    } else if (!preSelectedService && !preSelectedDoctor) {
      lastSelectionRef.current = null;
      setStep(1);
    }
  }, [isOpen, preSelectedService, preSelectedDoctor]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])')) as HTMLElement[];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const resetAndClose = () => {
    setStep(1);
    setCreatedAppointment(null);
    setValidationError('');
    onClose();
  };

  const next = () => {
    setValidationError('');
    if (step === 4) {
      if (!patientName.trim() || !patientPhone.trim()) {
        setValidationError('يرجى كتابة الاسم ورقم الجوال لتأكيد الحجز.');
        return;
      }
      const appointment: Appointment = {
        id: `appt-${Date.now()}`,
        patientName,
        patientPhone,
        branchId: selectedBranch.id,
        branchName: selectedBranch.name,
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date: selectedDate,
        timeSlot: selectedTime,
        notes: patientNotes,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        referenceCode: `TALIA-${Math.floor(100000 + Math.random() * 900000)}`,
      };
      setCreatedAppointment(appointment);
      onBookingConfirmed(appointment);
      setStepDirection(1);
      setStep(5);
      return;
    }
    setStepDirection(1);
    setStep((current) => Math.min(current + 1, 5));
  };

  const previous = () => {
    setValidationError('');
    setStepDirection(-1);
    setStep((current) => Math.max(current - 1, 1));
  };

  const optionClass = (selected: boolean) => `pressable tap-target w-full border-b hairline py-4 text-start ${selected ? 'bg-[#f2d6c6]/35' : 'bg-transparent'}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-0 overlay-backdrop sm:p-6"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.22, ease: EASE_OUT }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) resetAndClose(); }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: reduceMotion ? 0.2 : 0.25, ease: EASE_OUT }}
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FFFDF9] sm:h-auto sm:max-h-[92dvh] sm:max-w-4xl sm:soft-shadow"
            data-motion="transform"
          >
            <header className="shrink-0 border-b hairline px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[0.65rem] tracking-[0.12em] text-[#b97859]">خطوة {Math.min(step, 4)} من 4</span>
                  <h2 id="booking-title" className="font-display text-4xl sm:text-5xl">{step === 5 ? 'تم تأكيد موعدك' : 'احجزي موعدك'}</h2>
                </div>
                <button ref={closeButtonRef} onClick={resetAndClose} className="pressable tap-target flex items-center justify-center" aria-label="إغلاق الحجز"><X className="h-6 w-6 stroke-[1.4]" /></button>
              </div>
              {step < 5 && (
                <div className="mt-4 grid grid-cols-4 gap-2" aria-label="تقدم الحجز">
                  {[1, 2, 3, 4].map((value) => <span key={value} className={`h-0.5 ${step >= value ? 'bg-[#e6a17c]' : 'bg-[#d9cdc5]'}`} />)}
                </div>
              )}
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-8 sm:py-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, transform: reduceMotion ? 'none' : `translateX(${stepDirection * 16}px)` }}
                  animate={{ opacity: 1, transform: 'translateX(0)' }}
                  exit={{ opacity: 0, transform: reduceMotion ? 'none' : `translateX(${stepDirection * -12}px)` }}
                  transition={{ duration: reduceMotion ? 0.18 : 0.22, ease: EASE_OUT }}
                  data-motion="transform"
                >
                  {step === 1 && (
                    <section>
                      <h3 className="font-display text-3xl">اختاري الفرع الأقرب</h3>
                      <div className="mt-5 grid gap-x-7 sm:grid-cols-2">
                        {BRANCHES.map((branch) => (
                          <button key={branch.id} onClick={() => setSelectedBranch(branch)} className={optionClass(selectedBranch.id === branch.id)}>
                            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3">
                              <img src={branch.image} alt={branch.name} referrerPolicy="no-referrer" className="aspect-square w-full object-cover" />
                              <div><h4 className="font-display text-xl">{branch.name}</h4><p className="mt-1 line-clamp-2 text-xs leading-5 text-[#746e68]">{branch.address}</p></div>
                              {selectedBranch.id === branch.id && <Check className="h-4 w-4 text-[#b97859]" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 2 && (
                    <section>
                      <h3 className="font-display text-3xl">اختاري الخدمة</h3>
                      <div className="mt-5 grid max-h-[58dvh] gap-x-7 overflow-y-auto sm:grid-cols-2">
                        {SERVICES.map((service) => (
                          <button key={service.id} onClick={() => setSelectedService(service)} className={optionClass(selectedService.id === service.id)}>
                            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3">
                              <img src={service.image} alt={service.title} referrerPolicy="no-referrer" className="aspect-square w-full object-cover" />
                              <div><h4 className="font-display text-lg leading-snug">{service.title}</h4><p className="mt-1 text-xs text-[#746e68]">{service.duration} · {service.price} ر.س</p></div>
                              {selectedService.id === service.id && <Check className="h-4 w-4 text-[#b97859]" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 3 && (
                    <section>
                      <h3 className="font-display text-3xl">اختاري مقدم الخدمة</h3>
                      <div className="mt-5 grid gap-x-7 sm:grid-cols-2">
                        {DOCTORS.map((doctor) => (
                          <button key={doctor.id} onClick={() => setSelectedDoctor(doctor)} className={optionClass(selectedDoctor.id === doctor.id)}>
                            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3">
                              <img src={doctor.image} alt={doctor.name} referrerPolicy="no-referrer" className="aspect-square w-full object-cover" />
                              <div><h4 className="font-display text-xl">{doctor.name}</h4><p className="mt-1 line-clamp-2 text-xs leading-5 text-[#746e68]">{doctor.title}</p></div>
                              {selectedDoctor.id === doctor.id && <Check className="h-4 w-4 text-[#b97859]" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 4 && (
                    <section>
                      <h3 className="font-display text-3xl">اختاري الوقت وأكملي بياناتك</h3>
                      <div className="mt-5 grid gap-7 lg:grid-cols-2">
                        <div className="space-y-5">
                          <div><label htmlFor="booking-date" className="mb-2 flex items-center gap-2 text-sm font-bold"><Calendar className="h-4 w-4 text-[#b97859]" />التاريخ</label><input id="booking-date" type="date" value={selectedDate} min={new Date().toISOString().split('T')[0]} onChange={(event) => setSelectedDate(event.target.value)} className="editorial-field" /></div>
                          <div><span className="mb-2 flex items-center gap-2 text-sm font-bold"><Clock className="h-4 w-4 text-[#b97859]" />الوقت</span><div className="grid grid-cols-3 gap-2">{timeSlots.map((slot) => <button key={slot} type="button" onClick={() => setSelectedTime(slot)} className={`pressable tap-target rounded-lg border px-2 text-[0.7rem] ${selectedTime === slot ? 'border-[#e6a17c] bg-[#e6a17c]' : 'hairline'}`}>{slot}</button>)}</div></div>
                        </div>
                        <div className="space-y-4">
                          <div><label htmlFor="patient-name" className="mb-2 flex items-center gap-2 text-sm font-bold"><User className="h-4 w-4 text-[#b97859]" />الاسم الكامل</label><input id="patient-name" value={patientName} onChange={(event) => setPatientName(event.target.value)} className="editorial-field" placeholder="الاسم كما يظهر في الهوية" /></div>
                          <div><label htmlFor="patient-phone" className="mb-2 flex items-center gap-2 text-sm font-bold"><Phone className="h-4 w-4 text-[#b97859]" />رقم الجوال</label><input id="patient-phone" type="tel" value={patientPhone} onChange={(event) => setPatientPhone(event.target.value)} className="editorial-field" placeholder="05xxxxxxxx" dir="ltr" /></div>
                          <div><label htmlFor="patient-notes" className="mb-2 block text-sm font-bold">ملاحظات <span className="font-normal text-[#746e68]">(اختياري)</span></label><textarea id="patient-notes" rows={3} value={patientNotes} onChange={(event) => setPatientNotes(event.target.value)} className="editorial-field resize-none" /></div>
                          {validationError && <p role="alert" className="text-sm font-medium text-[#a44735]">{validationError}</p>}
                        </div>
                      </div>
                    </section>
                  )}

                  {step === 5 && createdAppointment && (
                    <section className="mx-auto max-w-xl py-5 text-center">
                      <CheckCircle className="mx-auto h-14 w-14 stroke-[1.2] text-[#b97859]" />
                      <h3 className="mt-5 font-display text-4xl">شكراً لك {createdAppointment.patientName}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#746e68]">تم حفظ موعدك. يمكنك العودة إليه من قائمة حجوزاتك في أي وقت.</p>
                      <dl className="mt-7 border-y hairline text-start">
                        <div className="flex justify-between gap-4 border-b hairline py-3 text-sm"><dt className="text-[#746e68]">الرقم المرجعي</dt><dd className="font-bold text-[#b97859]">{createdAppointment.referenceCode}</dd></div>
                        <div className="flex justify-between gap-4 border-b hairline py-3 text-sm"><dt className="text-[#746e68]">الخدمة</dt><dd>{createdAppointment.serviceTitle}</dd></div>
                        <div className="flex justify-between gap-4 border-b hairline py-3 text-sm"><dt className="text-[#746e68]">الفرع</dt><dd>{createdAppointment.branchName}</dd></div>
                        <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#746e68]">التاريخ والوقت</dt><dd>{createdAppointment.date} · {createdAppointment.timeSlot}</dd></div>
                      </dl>
                      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                        <a href={`https://wa.me/966501234567?text=${encodeURIComponent(`مرحباً عيادات تاليا، لدي موعد برقم ${createdAppointment.referenceCode}`)}`} target="_blank" rel="noopener noreferrer" className="editorial-button pressable"><Share2 className="h-4 w-4" />متابعة عبر واتساب</a>
                        <button onClick={resetAndClose} className="editorial-button editorial-button-dark pressable">إغلاق</button>
                      </div>
                    </section>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {step < 5 && (
              <footer className="safe-bottom shrink-0 border-t hairline bg-[#F8F4EF] px-4 py-3 sm:px-8 sm:py-4">
                <div className="flex items-center justify-between gap-3">
                  {step > 1 ? <button onClick={previous} className="pressable tap-target inline-flex items-center gap-1 text-sm"><ChevronRight className="h-4 w-4" />السابق</button> : <span />}
                  <button onClick={next} className="editorial-button pressable min-w-[10rem]">
                    <span>{step === 4 ? 'تأكيد الحجز' : 'متابعة'}</span><ChevronLeft className="h-4 w-4" />
                  </button>
                </div>
              </footer>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
