/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, CartItem, GrindOption } from './types';
import { PRODUCTS } from './data/coffeeData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductGridSection } from './components/ProductGridSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BrandValuesSection } from './components/BrandValuesSection';
import { FindUsSection } from './components/FindUsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { DisqusForum } from './components/DisqusForum';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CoffeeQuizModal } from './components/CoffeeQuizModal';
import { BrewGuidesModal } from './components/BrewGuidesModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { StoryModal } from './components/StoryModal';
import { LocationsModal } from './components/LocationsModal';
import { InfoModal } from './components/InfoModal';
import { ToastContainer, ToastMessage } from './components/Toast';

export default function App() {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState<string>('Shop Coffee');

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1, grind: 'Whole Bean' }
  ]);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [brewGuidesModalOpen, setBrewGuidesModalOpen] = useState(false);
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [locationsModalOpen, setLocationsModalOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<{ open: boolean; title: string; content: string }>({
    open: false,
    title: '',
    content: '',
  });

  // Toasts state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message?: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, grind: GrindOption, quantity: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.grind === grind
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, grind, quantity }];
    });
    addToast('Added to Bag', `${quantity}x ${product.name} (${grind}) added.`);
  };

  const handleQuickAddToCart = (product: Product) => {
    handleAddToCart(product, 'Whole Bean', 1);
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
    addToast('Item Removed', 'Removed item from bag.', 'info');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#4A443F] flex flex-col justify-between font-sans selection:bg-[#D4A373] selection:text-white">
      
      {/* Sticky Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenQuiz={() => setQuizModalOpen(true)}
        onOpenStory={() => setStoryModalOpen(true)}
        onOpenBrewGuides={() => setBrewGuidesModalOpen(true)}
        onOpenSubscription={() => setSubscriptionModalOpen(true)}
        onOpenLocations={() => setLocationsModalOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Main Page Layout */}
      <main className="w-full max-w-[1440px] mx-auto overflow-hidden flex-1">
        
        {/* 1. Hero Section */}
        <HeroSection
          onShopBeansClick={() => scrollToSection('product-grid')}
          onQuizClick={() => setQuizModalOpen(true)}
        />

        {/* 2. Introduction Section */}
        <AboutSection
          onLearnMoreClick={() => setStoryModalOpen(true)}
        />

        {/* 3. Product Grid Section */}
        <ProductGridSection
          products={PRODUCTS}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onQuickAddToCart={handleQuickAddToCart}
          onOpenQuiz={() => setQuizModalOpen(true)}
        />

        {/* 4. Brand Values Section */}
        <BrandValuesSection
          onLearnMoreClick={() => setStoryModalOpen(true)}
        />

        {/* 5. Locations Section */}
        <FindUsSection
          onOpenLocationsModal={() => setLocationsModalOpen(true)}
        />

        {/* 6. Newsletter Subscription Section */}
        <NewsletterSection
          onSubscribeSuccess={(email) =>
            addToast('Subscribed!', `Welcome to Canopy & Bean, ${email}`)
          }
        />

        {/* 7. Community Discussion Forum (Disqus) */}
        <DisqusForum />

      </main>

      {/* Footer */}
      <Footer
        onOpenStory={() => setStoryModalOpen(true)}
        onOpenBrewGuides={() => setBrewGuidesModalOpen(true)}
        onOpenSubscription={() => setSubscriptionModalOpen(true)}
        onOpenLocations={() => setLocationsModalOpen(true)}
        onScrollToShop={() => scrollToSection('product-grid')}
        onShowInfoModal={(title, content) => setInfoModal({ open: true, title, content })}
      />

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onShowToast={addToast}
      />

      <CoffeeQuizModal
        isOpen={quizModalOpen}
        onClose={() => setQuizModalOpen(false)}
        onAddToCart={handleAddToCart}
        onShowToast={addToast}
      />

      <BrewGuidesModal
        isOpen={brewGuidesModalOpen}
        onClose={() => setBrewGuidesModalOpen(false)}
        onShowToast={addToast}
      />

      <SubscriptionModal
        isOpen={subscriptionModalOpen}
        onClose={() => setSubscriptionModalOpen(false)}
        onShowToast={addToast}
      />

      <StoryModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
      />

      <LocationsModal
        isOpen={locationsModalOpen}
        onClose={() => setLocationsModalOpen(false)}
      />

      <InfoModal
        isOpen={infoModal.open}
        title={infoModal.title}
        content={infoModal.content}
        onClose={() => setInfoModal({ open: false, title: '', content: '' })}
      />

      {/* Toast Notification Layer */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

    </div>
  );
}
