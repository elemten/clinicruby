import React from 'react';
import { ArrowLeft, Calendar } from 'lucide-react';
import { OFFERS, SERVICES } from '../data/clinicData';
import { Offer, Service } from '../types';
import { Marquee } from './Marquee';
import { Reveal } from './Reveal';

interface OffersSectionProps { onSelectOfferToBook: (service: Service) => void }

const toService = (offer: Offer): Service => (
  SERVICES.find((service) => service.id === offer.serviceId) || {
    id: offer.id,
    title: offer.title,
    category: 'skin',
    categoryLabel: 'عرض خاص',
    description: offer.description,
    duration: '45 دقيقة',
    price: offer.price,
    originalPrice: offer.originalPrice,
    image: offer.image,
    features: offer.features,
  }
);

export const OffersSection: React.FC<OffersSectionProps> = ({ onSelectOfferToBook }) => {
  return (
    <section id="offers" className="overflow-hidden bg-[#FFFDF9] py-[clamp(4.5rem,8vw,7rem)]">
      <div className="editorial-shell">
        <Reveal className="mb-14 max-w-3xl">
          <span className="editorial-kicker">اختيارات هذا الشهر</span>
          <h2 className="editorial-title mt-4">العروض</h2>
          <p className="editorial-copy mt-4">باقات محدودة تجمع العلاجات الأكثر طلباً ضمن خطة واضحة وسعر مدروس، وتجدد كل شهر.</p>
        </Reveal>
      </div>

      <div className="edge-fade" style={{ '--fade-color': '#FFFDF9' } as React.CSSProperties}>
        <Marquee duration={40} ariaLabel="عروض عيادات تاليا">
          {OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="flex w-[19rem] flex-col overflow-hidden border hairline bg-[#F8F4EF] sm:w-[22rem]"
            >
              <button onClick={() => onSelectOfferToBook(toService(offer))} className="media-frame pressable relative block aspect-[4/3] w-full">
                <img src={offer.image} alt={offer.title} referrerPolicy="no-referrer" loading="lazy" />
                <span className="absolute start-3 top-3 bg-[#292724]/82 px-3 py-1 text-[0.65rem] font-bold text-white backdrop-blur-sm">
                  {offer.badge}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-[1.55rem] leading-snug">{offer.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#746e68]">{offer.description}</p>
                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <div>
                    <span className="block text-[0.65rem] text-[#746e68]">ابتداءً من</span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-display text-4xl text-[#b97859]">{offer.price}</span>
                      <span className="text-xs text-[#746e68]">ر.س</span>
                    </span>
                    <span className="mt-1 block text-[0.7rem] line-through text-[#a99f97]">{offer.originalPrice} ر.س</span>
                  </div>
                  <button onClick={() => onSelectOfferToBook(toService(offer))} className="editorial-button pressable">
                    <Calendar className="h-4 w-4" />
                    <span>احجزي</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </Marquee>
      </div>

      <div className="editorial-shell mt-8">
        <p className="flex items-center gap-2 text-xs text-[#746e68]">
          <ArrowLeft className="h-3.5 w-3.5" />
          اسحبي أو مرري لاكتشاف بقية العروض المتاحة هذا الشهر.
        </p>
      </div>
    </section>
  );
};