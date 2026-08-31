import React, { useRef } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Droplets,
  FlaskConical,
  ScanLine,
  Smile,
  Snowflake,
  Sparkles,
  Syringe,
  Waves,
  Zap,
} from 'lucide-react';
import { DEVICES } from '../data/clinicData';
import { Device } from '../types';
import { Reveal } from './Reveal';

const deviceIcon: Record<string, React.ElementType> = {
  'dev-hydrafacial': Droplets,
  'dev-morpheus8': Zap,
  'dev-candela': ScanLine,
  'dev-zoom4': Sparkles,
  'dev-coolsculpting': Snowflake,
  'dev-hyaluronic': FlaskConical,
  'dev-emax': Smile,
  'dev-rf': Waves,
  'dev-prp': Syringe,
};

const DeviceCard: React.FC<{ device: Device }> = ({ device }) => {
  const Icon = deviceIcon[device.id] || Sparkles;
  return (
    <article className="flex h-full w-[19rem] flex-col border hairline bg-[#FFFDF9] p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f2d6c6]/60 text-[#9e6248]">
        <Icon className="h-6 w-6 stroke-[1.5]" />
      </span>
      <h3 className="mt-5 font-display text-2xl leading-snug">{device.name}</h3>
      <p className="mt-1 text-xs font-bold text-[#b97859]">{device.tagline}</p>
      <p className="mt-3 text-xs leading-6 text-[#746e68]">{device.description}</p>
    </article>
  );
};

const ScrollRow: React.FC<{ label: string; items: Device[] }> = ({ label, items }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const isRtl = getComputedStyle(row).direction === 'rtl';
    const step = (isRtl ? -1 : 1) * direction * 320;
    row.scrollBy({ left: step, behavior: 'smooth' });
  };

  return (
    <div className="mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl leading-tight sm:text-4xl">{label}</h3>
          <p className="mt-2 text-xs text-[#746e68]">تمرري يساراً ويميناً لاستعراض القائمة.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} className="pressable tap-target flex items-center justify-center rounded-full border hairline bg-[#FFFDF9]" aria-label={`استعراض ${label} للخلف`}>
            <ChevronRight className="h-5 w-5" />
          </button>
          <button onClick={() => scroll(1)} className="pressable tap-target flex items-center justify-center rounded-full border hairline bg-[#FFFDF9]" aria-label={`استعراض ${label} للأمام`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div ref={rowRef} className="scroll-row mt-6 no-scrollbar">
        {items.map((device) => <DeviceCard key={device.id} device={device} />)}
      </div>
    </div>
  );
};

export const LatestTechnologiesDevicesSection: React.FC = () => {
  const technologies = DEVICES.filter((device) => device.category === 'technology');
  const devices = DEVICES.filter((device) => device.category === 'device');

  return (
    <section id="latest-tech" className="bg-[#F8F4EF] py-[clamp(4.5rem,8vw,7rem)]">
      <div className="editorial-shell">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] text-[#292724]">
            أحدث التقنيات والأجهزة
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#746e68] sm:text-base">
            نعتمد أحدث الأجهزة والتقنيات المعتمدة عالمياً، ويختار المستشار الذكي الأنسب لحالتك مع شرح مختصر لكل منها.
          </p>
        </Reveal>

        <ScrollRow label="أحدث التقنيات" items={technologies} />
        <ScrollRow label="أحدث الأجهزة" items={devices} />

        <Reveal className="mt-12">
          <p className="flex items-center gap-2 text-xs text-[#746e68]">
            <ArrowLeft className="h-3.5 w-3.5" />
            جميع الأجهزة مرخصة وموثقة من الهيئة العامة للغذاء والدواء، ويتم صيانتها وفق بروتوكولات الشركات المصنعة.
          </p>
        </Reveal>
      </div>
    </section>
  );
};