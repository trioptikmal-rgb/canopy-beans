import React from 'react';
import { HERO_IMAGE } from '../data/coffeeData';

interface HeroSectionProps {
  onShopBeansClick: () => void;
  onQuizClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopBeansClick, onQuizClick }) => {
  return (
    <section className="px-4 sm:px-8 py-10 md:py-16 relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
        
        {/* Left Callout Card */}
        <div className="md:col-span-5 flex flex-col gap-6 z-10 relative bg-[#F5F2ED] p-8 sm:p-10 md:p-12 rounded-[32px] sm:rounded-[40px] border border-[#E6E2DC] shadow-sm">
          <span className="bg-[#8B9474]/15 text-[#8B9474] font-label-caps text-xs px-3.5 py-1.5 rounded-full uppercase tracking-widest font-semibold self-start">
            Specialty Roastery
          </span>
          <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl text-[#4A443F] font-serif font-light leading-[1.1] tracking-tight">
            Wastefully<br />extravagant.
          </h1>
          <p className="font-body-lg text-base sm:text-lg text-[#4A443F]/80 max-w-md leading-relaxed">
            We source, roast, and brew coffees that demand attention. Slow down and savor the ritual.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onShopBeansClick}
              className="bg-[#8B9474] text-white font-label-caps text-xs px-8 py-4 rounded-full transition-all hover:bg-[#727B5C] active:scale-95 uppercase tracking-widest font-bold shadow-sm"
            >
              Shop Beans
            </button>
            <button
              onClick={onQuizClick}
              className="bg-[#D4A373] text-white font-label-caps text-xs px-6 py-4 rounded-full transition-all hover:bg-[#BA8C5E] active:scale-95 uppercase tracking-widest font-bold shadow-sm"
            >
              Find My Match
            </button>
          </div>
        </div>

        {/* Right Hero Image Card */}
        <div className="md:col-span-7 h-[420px] sm:h-[500px] md:h-[600px] relative rounded-[32px] sm:rounded-[40px] overflow-hidden border border-[#E6E2DC] shadow-sm">
          <img
            src={HERO_IMAGE}
            alt="A serene specialty coffee moment with latte art and camera"
            className="w-full h-full object-cover rounded-[32px] sm:rounded-[40px] absolute inset-0 transition-transform duration-1000 hover:scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-[#8B9474]/10 mix-blend-overlay rounded-[32px] sm:rounded-[40px] pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
};
