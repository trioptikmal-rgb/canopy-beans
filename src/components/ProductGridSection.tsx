import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';

interface ProductGridSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart: (product: Product) => void;
  onOpenQuiz: () => void;
}

export const ProductGridSection: React.FC<ProductGridSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAddToCart,
  onOpenQuiz,
}) => {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Filter' | 'Espresso' | 'Light' | 'Medium'>('All');

  const filteredProducts = products.filter((p) => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Filter') return p.bestFor.includes('Filter');
    if (filterCategory === 'Espresso') return p.bestFor.includes('Espresso');
    if (filterCategory === 'Light') return p.roastLevel === 'Light' || p.roastLevel === 'Medium-Light';
    if (filterCategory === 'Medium') return p.roastLevel === 'Medium' || p.roastLevel === 'Medium-Dark';
    return true;
  });

  return (
    <section id="product-grid" className="px-4 sm:px-8 py-10 md:py-16">
      
      {/* Top Bar Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E6E2DC] pb-4 gap-4">
        <div>
          <h2 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light">
            Freshly Roasted Beans
          </h2>
          <p className="text-xs sm:text-sm text-[#4A443F]/70 mt-1">
            Meticulously roasted in small batches twice weekly in Singapore.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(['All', 'Filter', 'Espresso', 'Light', 'Medium'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full font-label-caps text-[11px] uppercase tracking-wider transition-all ${
                filterCategory === cat
                  ? 'bg-[#8B9474] text-white font-bold'
                  : 'bg-[#F5F2ED] text-[#4A443F] hover:bg-[#E6E2DC]'
              }`}
            >
              {cat === 'All' ? 'View All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => onSelectProduct(product)}
            className="flex flex-col justify-between group cursor-pointer bg-white p-4 rounded-[24px] border border-[#E6E2DC] hover:shadow-lg transition-all duration-300"
          >
            <div>
              {/* Product Image Container */}
              <div className="aspect-square rounded-[20px] overflow-hidden relative bg-[#F5F2ED] mb-4 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Badge for Roast / Best For */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className="bg-[#8B9474]/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full font-label-caps uppercase tracking-wider">
                    {product.roastLevel}
                  </span>
                </div>

                {/* Quick Action Overlay on Hover */}
                <div className="absolute inset-0 bg-[#4A443F]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="bg-white text-[#4A443F] p-2.5 rounded-full shadow-md transition-transform hover:scale-110"
                    title="View details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAddToCart(product);
                    }}
                    className="bg-[#D4A373] hover:bg-[#BA8C5E] text-white p-2.5 rounded-full shadow-md transition-transform hover:scale-110"
                    title="Quick Add to Cart"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-md text-lg text-[#4A443F] font-serif font-light group-hover:text-[#8B9474] transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-[11px] text-[#4A443F]/60 font-medium">{product.weight}</span>
                </div>

                <p className="font-body-md text-sm text-[#4A443F]/70 line-clamp-1">
                  {product.tastingNotes.join(', ')}
                </p>
              </div>
            </div>

            {/* Price & Add to Cart button */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#E6E2DC]">
              <span className="font-price-display text-xl text-[#D4A373] font-bold">
                ${product.price.toFixed(2)}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAddToCart(product);
                }}
                className="bg-[#8B9474] hover:bg-[#727B5C] text-white px-3.5 py-1.5 rounded-full font-label-caps text-[11px] uppercase tracking-wider transition-colors"
              >
                + Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quiz Callout banner inside shop section */}
      <div className="mt-12 bg-[#F5F2ED] border border-[#E6E2DC] rounded-[24px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-[#D4A373]/20 p-3 rounded-full text-[#D4A373] shrink-0 mt-1">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-headline-md text-lg sm:text-xl text-[#4A443F] font-serif font-light">
              Not sure which coffee fits your brew setup?
            </h4>
            <p className="text-sm text-[#4A443F]/80 mt-1 max-w-xl">
              Answer 3 quick questions about your flavor preferences, roast preference, and brew equipment to discover your personalized match.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenQuiz}
          className="bg-[#8B9474] hover:bg-[#727B5C] text-white px-6 py-3 rounded-full font-label-caps text-xs uppercase tracking-widest whitespace-nowrap font-bold transition-transform active:scale-95"
        >
          Start 60s Coffee Quiz &rarr;
        </button>
      </div>

    </section>
  );
};
