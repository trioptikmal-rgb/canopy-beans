import React, { useState } from 'react';
import { CAFES } from '../data/coffeeData';
import { X, MapPin, Clock, Phone, Navigation, CheckCircle2 } from 'lucide-react';

interface LocationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationsModal: React.FC<LocationsModalProps> = ({ isOpen, onClose }) => {
  const [activeCafe, setActiveCafe] = useState(CAFES[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Cafe Selection Tabs */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E6E2DC]">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-label-caps text-[#D4A373] uppercase tracking-widest font-bold">
                Singapore Outlets
              </span>
              <button onClick={onClose} className="md:hidden text-[#4A443F]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light mb-4">
              Visit Canopy &amp; Bean
            </h3>

            <div className="space-y-3">
              {CAFES.map((cafe) => (
                <div
                  key={cafe.id}
                  onClick={() => setActiveCafe(cafe)}
                  className={`p-4 rounded-[20px] border cursor-pointer transition-all ${
                    activeCafe.id === cafe.id
                      ? 'border-[#D4A373] bg-[#F5F2ED] ring-1 ring-[#D4A373]'
                      : 'border-[#E6E2DC] bg-white hover:border-[#8B9474]'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif font-light text-base text-[#4A443F]">{cafe.name}</h4>
                    <span className="text-[10px] bg-[#EBF0E6] text-[#8B9474] px-2.5 py-0.5 rounded-full font-bold uppercase">
                      Open
                    </span>
                  </div>
                  <p className="text-xs text-[#4A443F]/80 mt-1">{cafe.address}, {cafe.city}</p>
                  <div className="flex items-center gap-1 text-xs text-[#D4A373] font-semibold mt-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{cafe.hours}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Active Cafe Features */}
            <div className="mt-6 p-4 bg-[#EBF0E6] rounded-[20px] border border-[#E6E2DC]">
              <span className="text-xs font-label-caps text-[#8B9474] uppercase tracking-wider font-bold block mb-2">
                Outlet Amenities &bull; {activeCafe.name}
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-xs text-[#4A443F]">
                {activeCafe.features.map((f) => (
                  <div key={f} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B9474] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E2DC] text-xs text-[#4A443F]/70">
            For event bookings or group coffee cuppings, call <span className="font-bold text-[#4A443F]">{activeCafe.phone}</span>.
          </div>
        </div>

        {/* Right Side: Google Map View */}
        <div className="md:w-1/2 bg-[#F5F2ED] p-6 sm:p-8 flex flex-col justify-between relative">
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <span className="text-xs font-label-caps text-[#4A443F] uppercase tracking-wider font-bold block mb-1">
              Location Map
            </span>
            <h4 className="font-headline-md text-xl text-[#4A443F] font-serif font-light mb-3">
              {activeCafe.name}
            </h4>

            <div className="w-full h-64 rounded-[20px] overflow-hidden border border-[#E6E2DC] shadow-sm bg-white">
              <iframe
                title={activeCafe.name}
                src={activeCafe.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            <div className="mt-4 p-3 bg-white rounded-[16px] border border-[#E6E2DC] text-xs text-[#4A443F]">
              <p className="font-semibold text-[#4A443F]">{activeCafe.address}</p>
              <p className="text-[#4A443F]/70 mt-0.5">{activeCafe.city} {activeCafe.postalCode}</p>
            </div>
          </div>

          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(activeCafe.name + ' ' + activeCafe.address + ' Singapore')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full bg-[#8B9474] hover:bg-[#727B5C] text-white py-3 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
          >
            <Navigation className="w-4 h-4 text-[#D4A373]" /> Open in Google Maps
          </a>
        </div>

      </div>
    </div>
  );
};
