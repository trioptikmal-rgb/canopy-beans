import React, { useState } from 'react';
import { Product, GrindOption } from '../types';
import { X, ShoppingBag, Check, Coffee, MapPin, Gauge, Mountain } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, grind: GrindOption, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [selectedGrind, setSelectedGrind] = useState<GrindOption>('Whole Bean');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const grindOptions: GrindOption[] = [
    'Whole Bean',
    'Espresso (Fine)',
    'Filter (Medium)',
    'French Press (Coarse)',
    'Aeropress (Medium-Fine)',
  ];

  const handleAdd = () => {
    onAddToCart(product, selectedGrind, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-3xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Product Image & Badges */}
        <div className="md:w-1/2 bg-[#F5F2ED] p-6 flex flex-col items-center justify-center relative min-h-[280px]">
          <button
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 bg-white/80 p-2 rounded-full text-[#4A443F] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[280px] aspect-square object-contain transition-transform duration-500 hover:scale-105 drop-shadow-md rounded-[20px]"
          />

          <div className="w-full mt-4 flex flex-wrap gap-2 justify-center">
            <span className="bg-[#8B9474] text-white text-xs font-label-caps uppercase tracking-wider px-3.5 py-1 rounded-full font-semibold">
              {product.roastLevel} Roast
            </span>
            <span className="bg-[#E6E2DC] text-[#4A443F] text-xs font-label-caps uppercase tracking-wider px-3.5 py-1 rounded-full font-semibold">
              Best for {product.bestFor.join(', ')}
            </span>
          </div>
        </div>

        {/* Right Side: Product Details & Options */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between relative">
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <span className="text-xs font-label-caps text-[#D4A373] uppercase tracking-widest font-bold">
              {product.weight} Bag
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light mt-1">
              {product.name}
            </h2>
            <p className="font-price-display text-2xl text-[#D4A373] font-bold mt-2">
              ${product.price.toFixed(2)}
            </p>

            <p className="font-body-md text-sm text-[#4A443F]/80 leading-relaxed mt-3">
              {product.description}
            </p>

            {/* Tasting Notes Badges */}
            <div className="mt-4">
              <span className="text-xs font-label-caps text-[#4A443F] uppercase tracking-wider block mb-2 font-bold">
                Flavor Profile
              </span>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="bg-[#F5F2ED] text-[#8B9474] border border-[#E6E2DC] px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    ✨ {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Specs */}
            <div className="grid grid-cols-2 gap-3 mt-5 p-3.5 bg-[#F5F2ED] rounded-[16px] border border-[#E6E2DC] text-xs">
              <div className="flex items-center gap-2 text-[#4A443F]">
                <MapPin className="w-4 h-4 text-[#D4A373]" />
                <div>
                  <span className="text-[10px] text-[#4A443F]/60 block uppercase font-label-caps">Origin</span>
                  <span className="font-semibold">{product.origin}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#4A443F]">
                <Gauge className="w-4 h-4 text-[#D4A373]" />
                <div>
                  <span className="text-[10px] text-[#4A443F]/60 block uppercase font-label-caps">Process</span>
                  <span className="font-semibold">{product.process}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#4A443F]">
                <Mountain className="w-4 h-4 text-[#D4A373]" />
                <div>
                  <span className="text-[10px] text-[#4A443F]/60 block uppercase font-label-caps">Altitude</span>
                  <span className="font-semibold">{product.altitude}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#4A443F]">
                <Coffee className="w-4 h-4 text-[#D4A373]" />
                <div>
                  <span className="text-[10px] text-[#4A443F]/60 block uppercase font-label-caps">Roast Date</span>
                  <span className="font-semibold">Weekly Fresh</span>
                </div>
              </div>
            </div>

            {/* Grind Selector */}
            <div className="mt-5">
              <label className="text-xs font-label-caps text-[#4A443F] uppercase tracking-wider block mb-2 font-bold">
                Select Grind Size
              </label>
              <select
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value as GrindOption)}
                className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] font-medium focus:outline-none focus:border-[#8B9474] transition-colors cursor-pointer"
              >
                {grindOptions.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Selector */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-label-caps text-[#4A443F] uppercase tracking-wider font-bold">
                Quantity
              </span>
              <div className="flex items-center border border-[#E6E2DC] rounded-full bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1 text-[#4A443F] hover:bg-[#F5F2ED] rounded-l-full transition-colors font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1 text-sm font-bold text-[#4A443F]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-1 text-[#4A443F] hover:bg-[#F5F2ED] rounded-r-full transition-colors font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="mt-6 pt-4 border-t border-[#E6E2DC]">
            <button
              onClick={handleAdd}
              disabled={added}
              className="w-full bg-[#D4A373] hover:bg-[#BA8C5E] text-white py-3.5 px-6 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Bag — ${(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
