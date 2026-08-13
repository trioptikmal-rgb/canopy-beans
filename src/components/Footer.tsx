import React from 'react';

interface FooterProps {
  onOpenStory: () => void;
  onOpenBrewGuides: () => void;
  onOpenSubscription: () => void;
  onOpenLocations: () => void;
  onScrollToShop: () => void;
  onShowInfoModal: (title: string, content: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenStory,
  onOpenBrewGuides,
  onOpenSubscription,
  onOpenLocations,
  onScrollToShop,
  onShowInfoModal,
}) => {
  return (
    <footer className="bg-[#4A443F] text-[#F5F2ED] font-body-md mt-16 sm:mt-24 border-t border-[#E6E2DC]/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 sm:px-12 py-12 sm:py-16 w-full max-w-[1440px] mx-auto">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4 col-span-1 md:col-span-2">
          <div className="font-display-lg text-3xl sm:text-4xl text-[#F5F2ED] font-serif font-light tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-[#8B9474] rounded-full flex items-center justify-center text-white text-base font-bold italic font-serif">C</div>
            <span>Canopy &amp; Bean</span>
          </div>
          <p className="text-[#F5F2ED]/80 font-body-md text-sm sm:text-base max-w-sm leading-relaxed mt-2">
            Elevating the daily ritual through ethically sourced, meticulously roasted specialty coffee. Handcrafted in Singapore.
          </p>
        </div>

        {/* Shop Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[#D4A373] font-label-caps text-xs uppercase tracking-widest font-bold mb-2">
            Shop
          </h4>
          <button
            onClick={onScrollToShop}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Coffee Beans
          </button>
          <button
            onClick={onOpenBrewGuides}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Brewing Gear
          </button>
          <button
            onClick={onOpenSubscription}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Subscription Plans
          </button>
        </div>

        {/* Information Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[#D4A373] font-label-caps text-xs uppercase tracking-widest font-bold mb-2">
            Information
          </h4>
          <button
            onClick={() => onShowInfoModal('Privacy Policy', 'At Canopy & Bean, we respect your privacy. We process customer orders securely and never sell your personal data.')}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onShowInfoModal('Terms of Service', 'All coffees are roasted to order and shipped within 48 hours of roasting for peak freshness across Singapore and globally.')}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Terms of Service
          </button>
          <button
            onClick={() => onShowInfoModal('Shipping Info', 'Free Singapore courier shipping on orders over S$50. Express same-day delivery available for islandwide roastery orders.')}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Shipping Info
          </button>
          <button
            onClick={() => onShowInfoModal('Wholesale Inquiry', 'Partner with Canopy & Bean for your cafe, office, or restaurant. We offer barista training, equipment setup, and custom roast profiles.')}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Wholesale
          </button>
          <button
            onClick={onOpenLocations}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Contact &amp; Locations
          </button>
          <button
            onClick={onOpenStory}
            className="text-left text-[#F5F2ED]/80 hover:text-[#D4A373] transition-colors text-sm"
          >
            Our Story &amp; Ethos
          </button>
        </div>

        {/* Bottom copyright line */}
        <div className="col-span-1 md:col-span-4 mt-8 pt-8 border-t border-[#F5F2ED]/15 text-[#F5F2ED]/60 text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            &copy; 2024 Canopy &amp; Bean Specialty Coffee. All rights reserved.
          </div>
          <div className="flex gap-4 text-[#F5F2ED]/80">
            <span>Singapore Roastery</span>
            <span>&bull;</span>
            <span>Ethically Sourced</span>
            <span>&bull;</span>
            <span>Micro-Batch Roasted</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
