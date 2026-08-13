import React, { useState } from 'react';
import { ShoppingBag, User, Sparkles, Menu, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenQuiz: () => void;
  onOpenStory: () => void;
  onOpenBrewGuides: () => void;
  onOpenSubscription: () => void;
  onOpenLocations: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenQuiz,
  onOpenStory,
  onOpenBrewGuides,
  onOpenSubscription,
  onOpenLocations,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tabName: string) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);

    if (tabName === 'Shop Coffee') {
      onScrollToSection('product-grid');
    } else if (tabName === 'Our Story') {
      onOpenStory();
    } else if (tabName === 'Brew Guides') {
      onOpenBrewGuides();
    } else if (tabName === 'Subscription') {
      onOpenSubscription();
    } else if (tabName === 'Locations') {
      onOpenLocations();
    }
  };

  return (
    <header className="bg-[#FDFCF8] sticky top-0 z-40 border-b border-[#E6E2DC] transition-colors duration-300">
      <div className="flex justify-between items-center px-4 sm:px-8 py-5 sm:py-6 w-full max-w-[1440px] mx-auto">
        
        {/* Mobile menu button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#4A443F] p-2 hover:text-[#8B9474] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          {[
            { name: 'Shop Coffee', action: () => handleNavClick('Shop Coffee') },
            { name: 'Our Story', action: () => handleNavClick('Our Story') },
            { name: 'Brew Guides', action: () => handleNavClick('Brew Guides') },
            { name: 'Subscription', action: () => handleNavClick('Subscription') },
            { name: 'Locations', action: () => handleNavClick('Locations') },
          ].map((item) => {
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={item.action}
                className={`relative font-label-caps text-xs uppercase tracking-[0.08em] transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#8B9474] font-bold after:content-[""] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-[#8B9474] after:rounded-full'
                    : 'text-[#4A443F]/80 hover:text-[#8B9474]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Brand Logo */}
        <div 
          onClick={() => {
            setActiveTab('Home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display-lg text-2xl sm:text-3xl md:text-4xl text-[#4A443F] tracking-tight cursor-pointer transition-all active:scale-95 font-serif flex items-center gap-2"
        >
          <div className="w-7 h-7 bg-[#8B9474] rounded-full flex items-center justify-center text-white text-sm font-bold italic font-serif">C</div>
          <span>Canopy &amp; Bean</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 sm:gap-4 items-center">
          {/* Quiz CTA Button */}
          <button
            onClick={onOpenQuiz}
            className="hidden lg:flex items-center gap-1.5 bg-[#F5F2ED] text-[#8B9474] hover:bg-[#8B9474] hover:text-white px-3.5 py-1.5 rounded-full font-label-caps text-[11px] uppercase tracking-wider transition-all border border-[#E6E2DC]"
            title="Find Your Perfect Bean Quiz"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            Coffee Quiz
          </button>

          {/* Account / Quiz Icon */}
          <button
            onClick={onOpenQuiz}
            className="p-2 text-[#4A443F] hover:text-[#8B9474] transition-all cursor-pointer active:scale-95 rounded-full hover:bg-[#F5F2ED]"
            title="Find Your Perfect Bean"
          >
            <User className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="p-2 text-[#4A443F] hover:text-[#8B9474] transition-all cursor-pointer active:scale-95 relative rounded-full hover:bg-[#F5F2ED]"
            title="Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#D4A373] text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FDFCF8]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FDFCF8] border-t border-[#E6E2DC] px-6 py-6 flex flex-col gap-4 animate-fade-in">
          <button
            onClick={() => handleNavClick('Shop Coffee')}
            className="text-left font-label-caps text-sm uppercase tracking-wider text-[#4A443F] py-2 border-b border-[#E6E2DC]"
          >
            Shop Coffee
          </button>
          <button
            onClick={() => handleNavClick('Our Story')}
            className="text-left font-label-caps text-sm uppercase tracking-wider text-[#4A443F] py-2 border-b border-[#E6E2DC]"
          >
            Our Story
          </button>
          <button
            onClick={() => handleNavClick('Brew Guides')}
            className="text-left font-label-caps text-sm uppercase tracking-wider text-[#4A443F] py-2 border-b border-[#E6E2DC]"
          >
            Brew Guides
          </button>
          <button
            onClick={() => handleNavClick('Subscription')}
            className="text-left font-label-caps text-sm uppercase tracking-wider text-[#4A443F] py-2 border-b border-[#E6E2DC]"
          >
            Subscription
          </button>
          <button
            onClick={() => handleNavClick('Locations')}
            className="text-left font-label-caps text-sm uppercase tracking-wider text-[#4A443F] py-2 border-b border-[#E6E2DC]"
          >
            Locations
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuiz();
            }}
            className="flex items-center justify-center gap-2 bg-[#8B9474] text-white py-3 rounded-full font-label-caps text-xs uppercase tracking-wider mt-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4A373]" /> Take Coffee Match Quiz
          </button>
        </div>
      )}
    </header>
  );
};
