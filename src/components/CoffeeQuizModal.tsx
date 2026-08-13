import React, { useState } from 'react';
import { Product, GrindOption } from '../types';
import { PRODUCTS } from '../data/coffeeData';
import { X, Sparkles, Check, RefreshCw, ShoppingBag } from 'lucide-react';

interface CoffeeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, grind: GrindOption, quantity: number) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const CoffeeQuizModal: React.FC<CoffeeQuizModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onShowToast,
}) => {
  const [step, setStep] = useState(1);
  const [brewMethod, setBrewMethod] = useState<string>('');
  const [flavorProfile, setFlavorProfile] = useState<string>('');
  const [roastPref, setRoastPref] = useState<string>('');
  const [matchedProduct, setMatchedProduct] = useState<Product | null>(null);

  if (!isOpen) return null;

  const handleCalculateMatch = () => {
    let best = PRODUCTS[0];
    if (flavorProfile === 'floral' || flavorProfile === 'citrus') {
      best = PRODUCTS.find((p) => p.id === 'ethiopia-yirgacheffe') || PRODUCTS[1];
    } else if (flavorProfile === 'jasmine') {
      best = PRODUCTS.find((p) => p.id === 'guatemala-geisha') || PRODUCTS[0];
    } else if (flavorProfile === 'chocolate' || brewMethod === 'espresso') {
      best = PRODUCTS.find((p) => p.id === 'house-blend') || PRODUCTS[3];
    } else if (flavorProfile === 'berry') {
      best = PRODUCTS.find((p) => p.id === 'kenya-mungaria') || PRODUCTS[2];
    }
    setMatchedProduct(best);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setBrewMethod('');
    setFlavorProfile('');
    setRoastPref('');
    setMatchedProduct(null);
  };

  const handleAddMatchToCart = () => {
    if (!matchedProduct) return;
    const grind: GrindOption = brewMethod === 'espresso' ? 'Espresso (Fine)' : 'Filter (Medium)';
    onAddToCart(matchedProduct, grind, 1);
    onShowToast('Added Match to Bag!', `${matchedProduct.name} (${grind}) added.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="flex items-center gap-2 text-[#D4A373] mb-1">
          <Sparkles className="w-5 h-5" />
          <span className="text-xs font-label-caps uppercase tracking-widest font-bold">
            Coffee Match Maker
          </span>
        </div>

        <h3 className="font-headline-md text-2xl text-[#4A443F] font-serif font-light">
          Find Your Perfect Coffee Bean
        </h3>

        {step < 4 && (
          <div className="flex items-center gap-2 mt-3 mb-6">
            <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-[#D4A373]' : 'bg-[#E6E2DC]'}`} />
            <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-[#D4A373]' : 'bg-[#E6E2DC]'}`} />
            <div className={`h-1.5 flex-1 rounded-full ${step >= 3 ? 'bg-[#D4A373]' : 'bg-[#E6E2DC]'}`} />
          </div>
        )}

        {/* Question 1: Brew Method */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm font-semibold text-[#4A443F]">
              Step 1 of 3: How do you usually brew your coffee at home?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'filter', title: 'Filter / Pour Over', desc: 'V60, Chemex, Kalita' },
                { id: 'espresso', title: 'Espresso / Milk Drinks', desc: 'Espresso machine, Moka pot' },
                { id: 'aeropress', title: 'AeroPress / French Press', desc: 'Immersion & plunger brews' },
                { id: 'any', title: 'Multiple / Anything', desc: 'Omni brewer or open to explore' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setBrewMethod(item.id);
                    setStep(2);
                  }}
                  className={`p-4 text-left rounded-[16px] border transition-all ${
                    brewMethod === item.id
                      ? 'border-[#D4A373] bg-[#F5F2ED] ring-1 ring-[#D4A373]'
                      : 'border-[#E6E2DC] bg-white hover:border-[#8B9474]'
                  }`}
                >
                  <span className="font-serif font-light text-sm text-[#4A443F] block">{item.title}</span>
                  <span className="text-xs text-[#4A443F]/70 block mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Question 2: Flavor Profile */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm font-semibold text-[#4A443F]">
              Step 2 of 3: Which flavor notes excite your palate the most?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'jasmine', title: 'Jasmine, Peach & Honey', desc: 'Elegant, floral, sweet like nectar' },
                { id: 'citrus', title: 'Bergamot, Lemon & Tea', desc: 'Crisp, citrusy, tea-like lightness' },
                { id: 'berry', title: 'Blackcurrant & Dark Fruits', desc: 'Juicy, punchy, complex acidity' },
                { id: 'chocolate', title: 'Milk Chocolate & Caramel', desc: 'Comforting, smooth, nut-forward' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFlavorProfile(item.id);
                    setStep(3);
                  }}
                  className={`p-4 text-left rounded-[16px] border transition-all ${
                    flavorProfile === item.id
                      ? 'border-[#D4A373] bg-[#F5F2ED] ring-1 ring-[#D4A373]'
                      : 'border-[#E6E2DC] bg-white hover:border-[#8B9474]'
                  }`}
                >
                  <span className="font-serif font-light text-sm text-[#4A443F] block">{item.title}</span>
                  <span className="text-xs text-[#4A443F]/70 block mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs text-[#4A443F]/70 hover:text-[#4A443F] underline mt-2"
            >
              &larr; Back to Step 1
            </button>
          </div>
        )}

        {/* Question 3: Roast Preference */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm font-semibold text-[#4A443F]">
              Step 3 of 3: What is your preferred roast density?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'light', title: 'Light Roast', desc: 'High acidity & origin character' },
                { id: 'medium-light', title: 'Medium-Light', desc: 'Balanced fruit & sweetness' },
                { id: 'medium', title: 'Medium Roast', desc: 'Rich body & low acidity' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setRoastPref(item.id);
                    handleCalculateMatch();
                  }}
                  className={`p-4 text-left rounded-[16px] border transition-all ${
                    roastPref === item.id
                      ? 'border-[#D4A373] bg-[#F5F2ED] ring-1 ring-[#D4A373]'
                      : 'border-[#E6E2DC] bg-white hover:border-[#8B9474]'
                  }`}
                >
                  <span className="font-serif font-light text-sm text-[#4A443F] block">{item.title}</span>
                  <span className="text-xs text-[#4A443F]/70 block mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="text-xs text-[#4A443F]/70 hover:text-[#4A443F] underline mt-2"
            >
              &larr; Back to Step 2
            </button>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && matchedProduct && (
          <div className="space-y-4 animate-fade-in text-center py-2">
            <span className="inline-block bg-[#EBF0E6] text-[#8B9474] font-bold text-xs px-3.5 py-1 rounded-full font-label-caps uppercase tracking-wider">
              100% Flavor Match
            </span>

            <div className="p-4 bg-white rounded-[20px] border border-[#E6E2DC] shadow-sm flex flex-col sm:flex-row items-center gap-4 text-left">
              <img
                src={matchedProduct.image}
                alt={matchedProduct.name}
                className="w-24 h-24 object-cover rounded-[14px] bg-[#F5F2ED] shrink-0"
              />
              <div className="flex-1">
                <h4 className="font-serif font-light text-xl text-[#4A443F]">
                  {matchedProduct.name}
                </h4>
                <p className="text-xs text-[#D4A373] font-semibold mt-0.5">
                  {matchedProduct.origin} &bull; {matchedProduct.roastLevel} Roast
                </p>
                <p className="text-xs text-[#4A443F]/80 mt-1 line-clamp-2">
                  {matchedProduct.description}
                </p>
                <p className="font-price-display font-bold text-lg text-[#D4A373] mt-2">
                  ${matchedProduct.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddMatchToCart}
                className="flex-1 bg-[#8B9474] hover:bg-[#727B5C] text-white py-3 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md"
              >
                <ShoppingBag className="w-4 h-4" /> Add Match to Bag
              </button>
              <button
                onClick={handleReset}
                className="bg-[#E6E2DC] text-[#4A443F] px-5 py-3 rounded-full font-label-caps text-xs uppercase tracking-wider font-bold hover:bg-[#8B9474] hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retake
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
