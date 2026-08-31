import React from 'react';
import { Service } from '../types';
import { SERVICES } from '../data/clinicData';
import {
  serviceBodyApproved,
  serviceDentalApproved,
  serviceLaserApproved,
  serviceSkinApproved,
} from '../assets/images';
import { Marquee } from './Marquee';
import { Reveal } from './Reveal';

interface ServiceDisplaySectionProps {
  onSelectServiceToBook: (service: Service) => void;
}

const categoryImage: Record<Service['category'], string> = {
  skin: serviceSkinApproved,
  laser: serviceLaserApproved,
  dental: serviceDentalApproved,
  body: serviceBodyApproved,
  hair: serviceSkinApproved,
};

const ServiceCard = ({ service, onSelect, key }: { service: Service; onSelect: () => void; key?: React.Key }) => (
  <button
    key={key}
    onClick={onSelect}
    className="media-frame pressable relative block aspect-square w-44 overflow-hidden bg-[#d9cec6] sm:w-56"
    aria-label={service.title}
  >
    <img src={categoryImage[service.category]} alt={service.categoryLabel} loading="lazy" />
    <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(28,25,23,0.78)_0%,rgba(28,25,23,0.08)_55%,transparent_75%)]" />
    <span className="absolute inset-x-0 bottom-0 p-4 text-start">
      <span className="block font-display text-lg leading-tight text-white">{service.title}</span>
      <span className="mt-1 block text-[0.65rem] leading-4 text-white/78">
        {service.categoryLabel} · {service.price} ر.س
      </span>
    </span>
  </button>
);

export const ServiceDisplaySection: React.FC<ServiceDisplaySectionProps> = ({ onSelectServiceToBook }) => {
  const rowOne = SERVICES.slice(0, 6);
  const rowTwo = [...SERVICES.slice(6)].reverse();

  return (
    <section id="service-display" className="overflow-hidden bg-[#F8F4EF] py-[clamp(4.5rem,8vw,7rem)]">
      <div className="editorial-shell">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] text-[#292724]">
            عرض الخدمات
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#746e68] sm:text-base">
            تصفحي جميع العلاجات في صفين متواصلين، واضغطي على أي خدمة للتعرف عليها أو حجزها مباشرة.
          </p>
        </Reveal>
      </div>

      <div className="edge-fade mt-14 lg:mt-16" style={{ '--fade-color': '#F8F4EF' } as React.CSSProperties}>
        <Marquee duration={42} ariaLabel="الخدمات - الصف الأول">
          {rowOne.map((service) => (
            <ServiceCard key={service.id} service={service} onSelect={() => onSelectServiceToBook(service)} />
          ))}
        </Marquee>
      </div>

      <div className="edge-fade mt-5" style={{ '--fade-color': '#F8F4EF' } as React.CSSProperties}>
        <Marquee duration={48} reverse ariaLabel="الخدمات - الصف الثاني">
          {rowTwo.map((service) => (
            <ServiceCard key={service.id} service={service} onSelect={() => onSelectServiceToBook(service)} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};