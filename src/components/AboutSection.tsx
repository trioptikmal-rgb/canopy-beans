import React from 'react';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  return (
    <section className="px-4 sm:px-8 my-12 sm:my-20">
      <div className="bg-[#F5F2ED] rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 md:p-16 flex flex-col items-center justify-center text-center shadow-sm border border-[#E6E2DC] max-w-[1376px] mx-auto">
        <div className="max-w-3xl flex flex-col items-center gap-4">
          <span className="bg-[#E6E2DC] text-[#8B9474] font-label-caps text-xs px-4 py-2 rounded-full uppercase tracking-widest font-bold">
            About Us
          </span>
          <h2 className="font-headline-md text-2xl sm:text-3xl md:text-4xl text-[#4A443F] font-serif font-light mt-2">
            Specialty Coffee Roasters in Singapore
          </h2>
          <p className="font-body-lg text-base sm:text-lg text-[#4A443F]/80 leading-relaxed max-w-2xl mt-1">
            Canopy &amp; Bean is dedicated to the pursuit of exceptional coffee. We believe in the power of a perfect cup to transform a moment, offering a sanctuary of flavor in the heart of the city.
          </p>
          <button
            onClick={onLearnMoreClick}
            className="mt-4 text-[#8B9474] hover:text-[#D4A373] font-label-caps text-xs uppercase tracking-widest font-bold underline underline-offset-4 transition-colors"
          >
            Read Our Full Story &rarr;
          </button>
        </div>
      </div>
    </section>
  );
};
