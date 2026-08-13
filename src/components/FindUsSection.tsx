import React from 'react';
import { CAFES } from '../data/coffeeData';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

interface FindUsSectionProps {
  onOpenLocationsModal: () => void;
}

export const FindUsSection: React.FC<FindUsSectionProps> = ({ onOpenLocationsModal }) => {
  return (
    <section className="px-4 sm:px-8 my-12 sm:my-20">
      <div className="bg-[#F5F2ED] rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 border border-[#E6E2DC] max-w-[1376px] mx-auto shadow-sm">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-label-caps uppercase tracking-widest text-[#D4A373] font-bold block mb-1">
            Singapore Locations
          </span>
          <h2 className="font-headline-md text-2xl sm:text-3xl md:text-4xl text-[#4A443F] font-serif font-light">
            Find Us
          </h2>
        </div>

        {/* Cafe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {CAFES.map((cafe) => (
            <div
              key={cafe.id}
              className="bg-white p-6 sm:p-8 rounded-[24px] border border-[#E6E2DC] flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-headline-md text-xl text-[#4A443F] font-serif font-light group-hover:text-[#8B9474] transition-colors">
                    {cafe.name}
                  </h3>
                  <span className="bg-[#EBF0E6] text-[#8B9474] text-[10px] font-bold px-2.5 py-1 rounded-full font-label-caps uppercase">
                    Singapore
                  </span>
                </div>

                <div className="space-y-2 text-sm text-[#4A443F]/80 font-body-md">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                    <p>{cafe.address}<br />{cafe.city} {cafe.postalCode}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-[#8B9474] font-semibold text-sm">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{cafe.hours}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-[#4A443F]/70 text-xs">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{cafe.phone}</span>
                  </div>
                </div>

                {/* Features tags */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#E6E2DC]">
                  {cafe.features.map((feat) => (
                    <span key={feat} className="bg-[#F5F2ED] text-[#4A443F] text-[11px] px-2.5 py-0.5 rounded-full">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E2DC]">
                <button
                  onClick={onOpenLocationsModal}
                  className="w-full flex items-center justify-center gap-2 bg-[#F5F2ED] hover:bg-[#8B9474] hover:text-white text-[#4A443F] py-2.5 rounded-full text-xs font-label-caps uppercase tracking-wider font-bold transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" /> View Map &amp; Details
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
