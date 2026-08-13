import React from 'react';
import { ROASTERY_IMAGE } from '../data/coffeeData';
import { X, Heart, ShieldCheck, Flame } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-3xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs font-label-caps text-[#D4A373] uppercase tracking-widest font-bold block mb-1">
          Our Story &amp; Philosophy
        </span>

        <h2 className="font-display-lg text-3xl sm:text-4xl text-[#4A443F] font-serif font-light">
          Canopy &amp; Bean Specialty Coffee
        </h2>

        <div className="mt-6 space-y-4 font-body-md text-sm text-[#4A443F]/80 leading-relaxed">
          <p>
            Founded in Singapore with a passion for slow living and artisanal coffee, Canopy &amp; Bean began with a simple belief: coffee is not merely a morning fix, but a grounding ritual that links farm, flame, and cup.
          </p>

          <div className="my-6 rounded-[24px] overflow-hidden h-64 shadow-md relative">
            <img
              src={ROASTERY_IMAGE}
              alt="Inside Canopy & Bean Roastery"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#4A443F]/90 text-white px-3.5 py-1 rounded-full text-xs font-label-caps uppercase">
              Singapore Roastery &amp; Cupping Lab
            </div>
          </div>

          <h3 className="font-headline-md text-xl text-[#4A443F] font-serif font-light pt-2">
            Pillars of Our Craft
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] space-y-2">
              <span className="text-[#8B9474] font-bold text-xs font-label-caps uppercase block">
                🌱 100% Direct Trade
              </span>
              <p className="text-xs text-[#4A443F]/80">
                We work directly with origin producers, paying significantly above fair-trade minimums to support regenerative agriculture.
              </p>
            </div>

            <div className="p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] space-y-2">
              <span className="text-[#8B9474] font-bold text-xs font-label-caps uppercase block">
                🔥 Loring Smart Roasting
              </span>
              <p className="text-xs text-[#4A443F]/80">
                Our convection roasters reduce carbon emissions by up to 80% while highlighting subtle varietal fruit &amp; floral notes.
              </p>
            </div>

            <div className="p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] space-y-2">
              <span className="text-[#8B9474] font-bold text-xs font-label-caps uppercase block">
                ☕ Singapore Community
              </span>
              <p className="text-xs text-[#4A443F]/80">
                From our Roastery cupping events to neighborhood espresso bars, we create tranquil sanctuaries for coffee lovers.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[#E6E2DC] text-center">
          <button
            onClick={onClose}
            className="bg-[#8B9474] text-white px-8 py-3 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold hover:bg-[#727B5C] transition-colors"
          >
            Close &amp; Explore Coffees
          </button>
        </div>

      </div>
    </div>
  );
};
