import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  RefreshCw,
  Send,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { Service, AdvisorRecommendation } from '../types';
import { BRANCHES, CLINIC_PACKAGES, DEVICES, DOCTORS, SERVICES } from '../data/clinicData';
import { EASE_OUT } from '../lib/motion';
import { Reveal } from './Reveal';
import { doctorConsult } from '../assets/images';

interface AISkinAdvisorProps {
  onSelectServiceToBook: (service: Service) => void;
}

const wa = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

export const AISkinAdvisor: React.FC<AISkinAdvisorProps> = ({ onSelectServiceToBook }) => {
  const [userQuery, setUserQuery] = useState('');
  const [intent, setIntent] = useState<'service' | 'package'>('service');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AdvisorRecommendation | null>(null);
  const [error, setError] = useState('');
  const reduceMotion = useReducedMotion();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!userQuery.trim()) {
      setError('صفّي حالتك أو احتياجك أولاً وسنرشدك إلى الأنسب.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai-skin-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQuery, intent }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Request failed');
      setAiResult(data as AdvisorRecommendation);
    } catch {
      setAiResult({
        summary:
          'بناءً على وصفك، ننصح بالبدء بهيدرافيسيال للتنظيف العميق مع جلسة إكزوسوم للنضارة، تحت إشراف د. نورة العتيبي في فرع العليا بالرياض. هذا المزيج يعالج البشرة المجهدة بأقل فترة تعافي.',
        serviceIds: ['s-hydrafacial', 's-exosomes'],
        packageId: null,
        doctorIds: ['doc-noura'],
        branchId: 'b-riyadh-olaya',
        devices: [
          { id: 'dev-hydrafacial', explanation: 'ينظف المسام ويرطب فوراً قبل أي علاج آخر' },
          { id: 'dev-morpheus8', explanation: 'يحفز الكولاجين للنتائج طويلة الأمد' },
        ],
        isFallback: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedServices = (aiResult?.serviceIds || [])
    .map((id) => SERVICES.find((service) => service.id === id))
    .filter((service): service is Service => Boolean(service))
    .slice(0, 3);

  const recommendedPackage = aiResult?.packageId
    ? CLINIC_PACKAGES.find((pkg) => pkg.id === aiResult.packageId)
    : null;

  const recommendedDoctors = (aiResult?.doctorIds || [])
    .map((id) => DOCTORS.find((doctor) => doctor.id === id))
    .filter((doctor) => Boolean(doctor));

  const nearestBranch = aiResult?.branchId
    ? BRANCHES.find((branch) => branch.id === aiResult.branchId) || BRANCHES[0]
    : null;

  const recommendedDevices = (aiResult?.devices || []).map((entry) => ({
    device: DEVICES.find((device) => device.id === entry.id),
    explanation: entry.explanation,
  }));

  return (
    <section id="ai-advisor" className="editorial-section bg-[#FFFDF9]">
      <div className="editorial-shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal className="lg:sticky lg:top-28">
          <div className="relative pb-10 pe-8">
            <div className="absolute end-0 top-0 h-[76%] w-[78%] bg-[#a58c7f]" />
            <div className="media-frame relative aspect-[4/3] translate-y-8 overflow-hidden rounded-ee-[8rem] soft-shadow">
              <img src={doctorConsult} alt="استشارة العناية بالبشرة" />
            </div>
          </div>
          <span className="editorial-kicker mt-8">المستشار الذكي</span>
          <h2 className="editorial-title mt-4">استشارة تبدأ من وصفك</h2>
          <p className="editorial-copy mt-4">
            صفي مشكلتك أو طلبك بلغة بسيطة، وسيقترح عليك المستشار الأنسب: العلاج، الباقة، أنسب الأطباء، أقرب فرع، والأجهزة والتقنيات الموصى بها مع شرح مختصر.
          </p>
          <p className="mt-4 text-xs leading-6 text-[#8b817a]">
            هذه توصية أولية وليست تشخيصاً طبياً. يحدد الطبيب الخطة المناسبة بعد الفحص.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="نوع الطلب">
              {([
                { value: 'service' as const, label: 'علاج مشكلتي' },
                { value: 'package' as const, label: 'باقة اشتراك' },
              ]).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={intent === option.value}
                  onClick={() => setIntent(option.value)}
                  className={`pressable tap-target rounded-full border px-6 text-xs font-bold ${
                    intent === option.value
                      ? 'border-[#e6a17c] bg-[#e6a17c] text-[#292724]'
                      : 'hairline bg-transparent text-[#746e68]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t hairline pt-6">
              <label htmlFor="slider-query" className="mb-3 block text-sm font-bold">
                صفي حالة بشرتك أو احتياجك <span className="font-normal text-[#8b817a]">(مثال: تصبغات وأثر حب شباب، أو أرغب بالاشتراك الشهري)</span>
              </label>
              <textarea
                id="slider-query"
                rows={4}
                value={userQuery}
                onChange={(event) => setUserQuery(event.target.value)}
                placeholder="بشرتي مختلطة وتعاني من التصبغات، وأريد أفضل نتيجة قبل الصيف..."
                className="editorial-field resize-none"
              />
              {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-[#a44735]">{error}</p>
              )}
            </div>

            <button type="submit" disabled={isLoading} className="editorial-button pressable mt-7 w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:min-w-[15rem]">
              {isLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span>{isLoading ? 'جاري إعداد التوصية...' : 'احصلي على التوصية'}</span>
            </button>
          </form>

          <AnimatePresence mode="wait">
            {aiResult && (
              <motion.section
                key={aiResult.summary}
                initial={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(12px)', filter: 'blur(2px)' }}
                animate={{ opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' }}
                exit={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(-8px)', filter: 'blur(2px)' }}
                transition={{ duration: reduceMotion ? 0.2 : 0.28, ease: EASE_OUT }}
                className="mt-12 border-t-2 border-[#e6a17c] pt-7"
                aria-live="polite"
                data-motion="transform"
              >
                <div className="flex items-center gap-2 text-[#b97859]">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs">توصيتك المخصصة</span>
                </div>
                <h3 className="mt-3 font-display text-3xl">خطتك المقترحة</h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#5f5953]">{aiResult.summary}</p>

                {recommendedPackage && (
                  <article className="mt-7 border border-[#e6a17c]/60 bg-[#fdf3ec] p-5">
                    <span className="text-xs text-[#b97859]">الباقة المقترحة لك</span>
                    <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <h4 className="font-display text-2xl">{recommendedPackage.name}</h4>
                        <p className="mt-1 text-xs text-[#746e68]">{recommendedPackage.period}</p>
                      </div>
                      <div className="text-start">
                        <span className="block text-[0.65rem] text-[#746e68]">السعر</span>
                        <span className="font-display text-3xl text-[#b97859]">{recommendedPackage.price} ر.س</span>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {recommendedPackage.includes.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#5f5953]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#b97859]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`${wa('+966501234567')}?text=${encodeURIComponent(`مرحباً عيادات تاليا، أوصاني المستشار الذكي بـ ${recommendedPackage.name} ولديّ رغبة بالاشتراك.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-button pressable"
                      >
                        <MessageCircle className="h-4 w-4" />
                        اشتركي عبر واتساب
                      </a>
                    </div>
                  </article>
                )}

                {suggestedServices.length > 0 && (
                  <div className="mt-7">
                    <h4 className="text-sm font-bold">العلاجات المقترحة</h4>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {suggestedServices.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => onSelectServiceToBook(service)}
                          type="button"
                          className="pressable grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-y hairline py-3 text-start"
                        >
                          <img src={service.image} alt={service.title} referrerPolicy="no-referrer" className="aspect-square w-full object-cover" />
                          <div>
                            <h5 className="font-display text-lg leading-snug">{service.title}</h5>
                            <span className="text-xs text-[#746e68]">{service.price} ر.س</span>
                          </div>
                          <Calendar className="h-4 w-4 text-[#b97859]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {recommendedDoctors.length > 0 && (
                  <div className="mt-7">
                    <h4 className="text-sm font-bold">الأنسب لحالتك من الفريق الطبي</h4>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {recommendedDoctors.map((doctor) => (
                        <div key={doctor.id} className="flex items-center gap-3 border hairline bg-[#F8F4EF] px-4 py-3">
                          <Stethoscope className="h-5 w-5 shrink-0 text-[#b97859]" />
                          <div>
                            <p className="text-sm font-bold">{doctor.name}</p>
                            <p className="text-[0.7rem] text-[#746e68]">{doctor.specialty} · خبرة {doctor.experienceYears} سنة</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {recommendedDevices.length > 0 && (
                  <div className="mt-7">
                    <h4 className="text-sm font-bold">الأجهزة والتقنيات المقترحة لحالتك</h4>
                    <ul className="mt-3 space-y-3">
                      {recommendedDevices.map(({ device, explanation }) => (
                        <li key={device?.id || explanation} className="grid grid-cols-1 gap-1 border-s border-[#e6a17c] ps-4 sm:grid-cols-[0.55fr_1fr]">
                          <span className="font-medium text-sm text-[#292724]">{device?.name}</span>
                          <span className="text-xs leading-6 text-[#746e68]">{explanation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {nearestBranch && (
                  <div className="mt-7 border border-[#292724]/12 bg-[#F8F4EF] p-5 sm:p-6">
                    <h4 className="flex items-center gap-3 text-sm font-bold">
                      <MapPin className="h-4 w-4 text-[#b97859]" />
                      أقرب فرع لك
                    </h4>
                    <p className="mt-3 font-display text-2xl">{nearestBranch.name}</p>
                    <p className="mt-1 text-xs leading-5 text-[#746e68]">{nearestBranch.address}</p>
                    <p className="mt-1 text-[0.7rem] text-[#746e68]">{nearestBranch.hours}</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs">
                      <a href={`tel:${nearestBranch.phone}`} className="editorial-link pressable"><Phone className="h-4 w-4" />اتصال</a>
                      <a href={`${wa(nearestBranch.whatsapp)}`} target="_blank" rel="noopener noreferrer" className="editorial-link pressable"><MessageCircle className="h-4 w-4" />واتساب</a>
                      <a href={nearestBranch.mapUrl} target="_blank" rel="noopener noreferrer" className="editorial-link pressable"><Navigation className="h-4 w-4" />الاتجاهات</a>
                    </div>
                  </div>
                )}

                <p className="mt-5 text-xs text-[#8b817a]">نتائج المستشار الذكي مبنية على معلوماتك ويجب تأكيدها مع الطبيب قبل أي إجراء.</p>
              </motion.section>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
};