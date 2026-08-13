import React, { useState } from 'react';
import { GrindOption } from '../types';
import { X, Check, Calendar, Coffee, Sparkles, Truck } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message?: string) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [bags, setBags] = useState<number>(2);
  const [frequency, setFrequency] = useState<'Weekly' | 'Bi-Weekly' | 'Monthly'>('Bi-Weekly');
  const [grind, setGrind] = useState<GrindOption>('Whole Bean');
  const [coffeeType, setCoffeeType] = useState<'Roaster Special' | 'House Blend' | 'Single Origin Rotating'>('Roaster Special');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  const baseBagPrice = 22.0;
  const discountMultiplier = 0.9; // 10% subscriber discount
  const estimatedPrice = bags * baseBagPrice * discountMultiplier;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    onShowToast('Subscription Activated!', `Recurrent order of ${bags}x ${grind} bags (${frequency}) confirmed.`);
    setTimeout(() => {
      setSubscribed(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Tag & Title */}
        <div className="flex items-center gap-2 text-[#D4A373] mb-1">
          <Calendar className="w-5 h-5" />
          <span className="text-xs font-label-caps uppercase tracking-widest font-bold">
            Canopy Coffee Club
          </span>
        </div>

        <h3 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light">
          Flexible Coffee Subscription
        </h3>
        <p className="text-sm text-[#4A443F]/80 mt-1">
          Never run out of freshly roasted beans. Enjoy 10% off retail prices, free islandwide delivery, and total pause/cancel freedom anytime.
        </p>

        {subscribed ? (
          <div className="py-12 text-center flex flex-col items-center animate-fade-in">
            <div className="bg-[#EBF0E6] p-4 rounded-full text-[#8B9474] mb-4">
              <Check className="w-8 h-8 text-[#D4A373]" />
            </div>
            <h4 className="font-headline-md text-2xl text-[#4A443F] font-serif font-light">
              Welcome to the Club!
            </h4>
            <p className="text-sm text-[#4A443F]/80 mt-2 max-w-sm">
              Your first batch will be roasted in Singapore this week and delivered directly to your doorstep.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="mt-6 space-y-6">
            
            {/* Step 1: Coffee Preference */}
            <div>
              <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-2 font-bold">
                1. Choose Coffee Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'Roaster Special', name: "Roaster's Choice", desc: 'Surprise curated micro-lots' },
                  { id: 'House Blend', name: 'House Blend', desc: 'Chocolate & caramel comfort' },
                  { id: 'Single Origin Rotating', name: 'Rotating Origins', desc: 'Bright floral & fruity profiles' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setCoffeeType(type.id as any)}
                    className={`p-3 text-left rounded-[16px] border text-xs transition-all ${
                      coffeeType === type.id
                        ? 'border-[#D4A373] bg-[#F5F2ED] font-bold ring-1 ring-[#D4A373]'
                        : 'border-[#E6E2DC] bg-white hover:border-[#8B9474]'
                    }`}
                  >
                    <span className="text-[#4A443F] font-serif font-light block">{type.name}</span>
                    <span className="text-[#4A443F]/70 text-[11px] font-normal block mt-0.5">{type.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Quantity & Frequency */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-2 font-bold">
                  2. Number of 250g Bags
                </label>
                <div className="flex gap-2">
                  {[1, 2, 4].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setBags(count)}
                      className={`flex-1 py-2.5 text-xs font-bold rounded-full border transition-all ${
                        bags === count
                          ? 'bg-[#8B9474] text-white border-[#8B9474]'
                          : 'bg-white text-[#4A443F] border-[#E6E2DC] hover:bg-[#F5F2ED]'
                      }`}
                    >
                      {count} Bag{count > 1 ? 's' : ''} ({count * 250}g)
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-2 font-bold">
                  3. Delivery Frequency
                </label>
                <div className="flex gap-2">
                  {(['Weekly', 'Bi-Weekly', 'Monthly'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`flex-1 py-2.5 text-[11px] font-bold rounded-full border transition-all ${
                        frequency === freq
                          ? 'bg-[#D4A373] text-white border-[#D4A373]'
                          : 'bg-white text-[#4A443F] border-[#E6E2DC] hover:bg-[#F5F2ED]'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Grind Choice */}
            <div>
              <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-2 font-bold">
                4. Select Grind
              </label>
              <select
                value={grind}
                onChange={(e) => setGrind(e.target.value as GrindOption)}
                className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] font-medium focus:outline-none focus:border-[#8B9474]"
              >
                <option value="Whole Bean">Whole Bean (Recommended)</option>
                <option value="Espresso (Fine)">Espresso (Fine)</option>
                <option value="Filter (Medium)">Filter (Medium)</option>
                <option value="French Press (Coarse)">French Press (Coarse)</option>
                <option value="Aeropress (Medium-Fine)">Aeropress (Medium-Fine)</option>
              </select>
            </div>

            {/* Price Summary Box */}
            <div className="p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#4A443F] font-bold">Subscription Summary</span>
                <span className="text-xs bg-[#EBF0E6] text-[#8B9474] px-2.5 py-0.5 rounded-full font-bold">10% OFF</span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <div className="text-xs text-[#4A443F]/80">
                  {bags}x {coffeeType} ({grind}) &bull; {frequency}
                </div>
                <div className="text-right">
                  <span className="font-price-display text-xl font-bold text-[#D4A373]">
                    ${estimatedPrice.toFixed(2)}
                  </span>
                  <span className="text-xs text-[#4A443F]/60 block">per shipment (Free Delivery)</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#8B9474] hover:bg-[#727B5C] text-white py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 shadow-md active:scale-95"
            >
              Start Subscription &bull; ${estimatedPrice.toFixed(2)}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
