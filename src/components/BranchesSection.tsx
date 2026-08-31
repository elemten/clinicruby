import React, { useState } from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRANCHES } from '../data/clinicData';
import { Reveal } from './Reveal';

export const BranchesSection: React.FC = () => {
  const [activeId, setActiveId] = useState(BRANCHES[0].id);
  const activeBranch = BRANCHES.find((branch) => branch.id === activeId) || BRANCHES[0];

  return (
    <section id="branches" className="editorial-section bg-[#FFFDF9]">
      <div className="editorial-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal className="relative">
          <div className="absolute -start-5 -top-5 h-40 w-36 bg-[#f2d6c6]" />
          <div className="media-frame relative aspect-[4/3] soft-shadow">
            <img key={activeBranch.id} src={activeBranch.image} alt={activeBranch.name} referrerPolicy="no-referrer" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <a href={`tel:${activeBranch.phone}`} className="editorial-link pressable"><Phone className="h-4 w-4" />اتصال</a>
            <a href={`https://wa.me/${activeBranch.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="editorial-link pressable"><MessageCircle className="h-4 w-4" />واتساب</a>
            <a href={activeBranch.mapUrl} target="_blank" rel="noopener noreferrer" className="editorial-link pressable"><Navigation className="h-4 w-4" />الاتجاهات</a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <span className="editorial-kicker">فروعنا في المملكة</span>
          <h2 className="editorial-title mt-4">فروع عيادات تاليا</h2>
          <div className="mt-8 border-t hairline">
            {BRANCHES.map((branch) => {
              const active = branch.id === activeId;
              return (
                <button key={branch.id} onClick={() => setActiveId(branch.id)} className="pressable w-full border-b hairline py-5 text-start">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <MapPin className={`h-5 w-5 stroke-[1.4] ${active ? 'text-[#b97859]' : 'text-[#746e68]'}`} />
                      <div>
                        <h3 className={`font-display text-2xl ${active ? 'text-[#292724]' : 'text-[#746e68]'}`}>{branch.name}</h3>
                        <p className="mt-1 text-xs leading-5 text-[#746e68]">{branch.address}</p>
                      </div>
                    </div>
                    <span className="text-[0.65rem] text-[#b97859]">{branch.city}</span>
                  </div>
                  {active && <p className="mt-3 ps-8 text-xs text-[#746e68]">{branch.hours}</p>}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
