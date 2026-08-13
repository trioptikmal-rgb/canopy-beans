import React from 'react';
import { ROASTERY_IMAGE } from '../data/coffeeData';

interface BrandValuesSectionProps {
  onLearnMoreClick: () => void;
}

export const BrandValuesSection: React.FC<BrandValuesSectionProps> = ({ onLearnMoreClick }) => {
  return (
    <section className="px-4 sm:px-8 py-10 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
        
        {/* Left Roastery Image */}
        <div className="h-[380px] sm:h-[450px] md:h-[500px] rounded-[32px] overflow-hidden border border-[#E6E2DC] shadow-sm">
          <img
            src={ROASTERY_IMAGE}
            alt="Coffee Roastery with master roaster inspecting fresh roasted beans"
            className="w-full h-full object-cover rounded-[32px] hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>

        {/* Right Brand Values Content Card */}
        <div className="bg-[#F5F2ED] rounded-[32px] p-8 sm:p-10 md:p-12 flex flex-col justify-center gap-6 border border-[#E6E2DC] shadow-sm">
          <h2 className="font-display-lg text-3xl sm:text-4xl md:text-5xl text-[#4A443F] font-serif font-light leading-tight">
            Abundance, generosity, and care.
          </h2>
          <p className="font-body-lg text-base sm:text-lg text-[#4A443F]/80 leading-relaxed">
            Every bean we roast represents a commitment to the farmers who grew it and the community that drinks it. We roast with precision to highlight the natural character of each lot.
          </p>
          <div>
            <button
              onClick={onLearnMoreClick}
              className="bg-[#8B9474] text-white font-label-caps text-xs px-8 py-4 rounded-full transition-all hover:bg-[#727B5C] active:scale-95 uppercase tracking-widest font-bold shadow-sm"
            >
              Learn More
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
