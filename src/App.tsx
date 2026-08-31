import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { QuoteBannerSection } from './components/QuoteBannerSection';
import { BeautyClinicSection } from './components/BeautyClinicSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDisplaySection } from './components/ServiceDisplaySection';
import { OffersSection } from './components/OffersSection';
import { PackagesSection } from './components/PackagesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { AISkinAdvisor } from './components/AISkinAdvisor';
import { LatestTechnologiesDevicesSection } from './components/LatestTechnologiesDevicesSection';
import { BranchesSection } from './components/BranchesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FloatingActions } from './components/FloatingActions';
import { Service, Doctor, Appointment } from './types';
import { Calendar, Trash2, X } from 'lucide-react';
import { backdrop, EASE_DRAWER, EASE_OUT } from './lib/motion';
import { useDialogAccessibility } from './hooks/useDialogAccessibility';

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceToBook, setSelectedServiceToBook] = useState<Service | null>(null);
  const [selectedDoctorToBook, setSelectedDoctorToBook] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedAppointments, setSavedAppointments] = useState<Appointment[]>([]);
  const [showAppointmentsDrawer, setShowAppointmentsDrawer] = useState(false);
  const appointmentsDrawerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Load saved appointments from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem('talia_appointments');
      if (stored) {
        setSavedAppointments(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse saved appointments', e);
    }
  }, []);

  useDialogAccessibility(showAppointmentsDrawer, appointmentsDrawerRef, () => setShowAppointmentsDrawer(false));

  const handleBookingConfirmed = (newAppt: Appointment) => {
    const updated = [newAppt, ...savedAppointments];
    setSavedAppointments(updated);
    try {
      localStorage.setItem('talia_appointments', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save appointment to localStorage', e);
    }
  };

  const handleRemoveAppointment = (id: string) => {
    const updated = savedAppointments.filter((a) => a.id !== id);
    setSavedAppointments(updated);
    localStorage.setItem('talia_appointments', JSON.stringify(updated));
  };

  const handleOpenBooking = () => {
    setSelectedServiceToBook(null);
    setSelectedDoctorToBook(null);
    setIsBookingOpen(true);
  };

  const handleSelectServiceToBook = (service: Service) => {
    setSelectedServiceToBook(service);
    setSelectedDoctorToBook(null);
    setIsBookingOpen(true);
  };

  const handleSelectDoctorToBook = (doctor: Doctor) => {
    setSelectedServiceToBook(null);
    setSelectedDoctorToBook(doctor);
    setIsBookingOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div
      className={`min-h-[100dvh] w-full max-w-full overflow-x-hidden flex flex-col bg-[#F8F4EF] text-[#292724] ${
        lang === 'ar' ? 'text-right' : 'text-left'
      }`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Navigation Header */}
      <Header
        onOpenBooking={handleOpenBooking}
        onNavigateTo={scrollToSection}
        savedAppointmentsCount={savedAppointments.length}
        lang={lang}
        onToggleLang={toggleLanguage}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Banner (WOLY Facelift Treatment style) */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onNavigateTo={scrollToSection}
          onSearchQuery={(q) => setSearchQuery(q)}
          lang={lang}
        />

        {/* 2. About Talia */}
        <BeautyClinicSection onOpenBooking={handleOpenBooking} onNavigateTo={scrollToSection} lang={lang} />

        {/* 3. Key specialties (auto ticker) */}
        <WhatWeDoSection lang={lang} />

        {/* 4. Services & Treatments */}
        <ServicesSection
          onSelectServiceToBook={handleSelectServiceToBook}
          externalSearchQuery={searchQuery}
        />

        {/* 5. Service Display - 2 rows of square cards scrolling sideways */}
        <ServiceDisplaySection onSelectServiceToBook={handleSelectServiceToBook} />

        {/* 6. Exclusive Offers & Deals (marquee) */}
        <OffersSection onSelectOfferToBook={handleSelectServiceToBook} />

        {/* 7. Service Packages for the Clinic */}
        <PackagesSection />

        {/* 8. AI advisor - recommends service/package, specialists, nearest branch, devices */}
        <AISkinAdvisor onSelectServiceToBook={handleSelectServiceToBook} />

        {/* 9. Editorial philosophy */}
        <QuoteBannerSection lang={lang} />

        {/* 10. Before & After Visual Slider + result details */}
        <BeforeAfterSection onSelectServiceToBook={handleSelectServiceToBook} />

        {/* 11. Doctors & Specialists (above reviews and locations) */}
        <DoctorsSection onSelectDoctorToBook={handleSelectDoctorToBook} />

        {/* 12. Branches & Contact */}
        <BranchesSection />

        {/* 13. Latest Technologies & Devices (right before the reviews) */}
        <LatestTechnologiesDevicesSection />

        {/* 14. Testimonials - horizontal scrolling reviews */}
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer onNavigateTo={scrollToSection} onOpenBooking={handleOpenBooking} />

      {/* Booking Modal Wizard */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preSelectedService={selectedServiceToBook}
        preSelectedDoctor={selectedDoctorToBook}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <FloatingActions>
        <WhatsAppButton lang={lang} />
        {savedAppointments.length > 0 && (
        <div className="pointer-events-auto max-w-full">
          <button
            onClick={() => setShowAppointmentsDrawer(!showAppointmentsDrawer)}
            className="editorial-button editorial-button-dark pressable max-w-full shadow-xl"
          >
            <Calendar className="w-4 h-4 text-[#E8C4B8]" />
            <span>
              {lang === 'ar' ? `حجوزاتي (${savedAppointments.length})` : `STORE (${savedAppointments.length})`}
            </span>
          </button>
        </div>
        )}
      </FloatingActions>

      {/* Saved Appointments Drawer */}
      <AnimatePresence>
        {showAppointmentsDrawer && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-end overlay-backdrop"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.22, ease: EASE_OUT }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAppointmentsDrawer(false); }}
        >
          <motion.aside
            ref={appointmentsDrawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'الحجوزات المؤكدة' : 'Confirmed appointments'}
            initial={{ transform: reduceMotion ? 'translateX(0)' : 'translateX(100%)' }}
            animate={{ transform: 'translateX(0)' }}
            exit={{ transform: reduceMotion ? 'translateX(0)' : 'translateX(100%)' }}
            transition={{ duration: reduceMotion ? 0.2 : 0.28, ease: EASE_DRAWER }}
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto overscroll-contain bg-[#FFFDF9] p-5 shadow-2xl sm:p-7"
            data-motion="transform"
          >
            <div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#C07A68]" />
                  <h3 className="font-display text-2xl text-[#292724]">
                    {lang === 'ar' ? 'قائمة حجوزاتك المؤكدة' : 'Confirmed Appointments'}
                  </h3>
                </div>

                <button
                  onClick={() => setShowAppointmentsDrawer(false)}
                    className="pressable tap-target flex items-center justify-center text-[#746e68]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {savedAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="relative space-y-2 border-b hairline py-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#b97859]">
                        {appt.referenceCode}
                      </span>
                      <button
                        onClick={() => handleRemoveAppointment(appt.id)}
                        className="pressable tap-target flex items-center justify-center text-[#746e68] hover:text-red-600"
                        title={lang === 'ar' ? 'إلغاء الموعد' : 'Cancel'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="text-xs font-bold text-[#2C2623]">{appt.serviceTitle}</h4>
                    <div className="text-[11px] text-gray-600 font-medium space-y-0.5">
                      <p>📍 {appt.branchName}</p>
                      <p>👨‍⚕️ {appt.doctorName}</p>
                      <p className="text-[#C07A68] font-bold">
                        📅 {appt.date} - {appt.timeSlot}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setShowAppointmentsDrawer(false);
                handleOpenBooking();
              }}
              className="editorial-button pressable w-full"
            >
              + {lang === 'ar' ? 'حجز موعد جديد' : 'New Appointment'}
            </button>
          </motion.aside>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
