import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle2, Truck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onShowToast: (title: string, message?: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShowToast,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: 'Singapore',
    postalCode: '',
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 50;
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 5.0;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    onShowToast('Order Placed!', `Thank you ${formData.name || 'Coffee Lover'}. Order confirmation sent to ${formData.email || 'your email'}.`);
  };

  const handleFinish = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FDFCF8] shadow-2xl flex flex-col border-l border-[#E6E2DC]">
          
          {/* Header */}
          <div className="p-6 bg-[#F5F2ED] border-b border-[#E6E2DC] flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#4A443F]">
              <ShoppingBag className="w-5 h-5 text-[#D4A373]" />
              <h3 className="font-headline-md text-xl font-serif font-light">Your Coffee Bag</h3>
            </div>
            <button
              onClick={() => {
                setCheckoutStep('cart');
                onClose();
              }}
              className="text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          {checkoutStep === 'cart' && subtotal > 0 && (
            <div className="bg-[#EBF0E6] px-6 py-3 border-b border-[#E6E2DC] text-xs text-[#8B9474]">
              {subtotal >= freeShippingThreshold ? (
                <div className="flex items-center gap-2 text-[#8B9474] font-semibold">
                  <Truck className="w-4 h-4 text-[#D4A373]" />
                  <span>🎉 You qualified for FREE Singapore Courier Delivery!</span>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between mb-1 font-medium text-[#4A443F]">
                    <span>Add ${(freeShippingThreshold - subtotal).toFixed(2)} more for FREE shipping</span>
                    <span>${subtotal.toFixed(2)} / ${freeShippingThreshold}</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-1.5 overflow-hidden border border-[#E6E2DC]">
                    <div
                      className="bg-[#D4A373] h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {checkoutStep === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="bg-[#F5F2ED] p-4 rounded-full text-[#D4A373] mb-4">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h4 className="font-headline-md text-lg text-[#4A443F] font-serif font-light">
                      Your bag is empty
                    </h4>
                    <p className="text-sm text-[#4A443F]/70 mt-1 max-w-xs">
                      Discover our freshly roasted single origin coffees and signature house blend.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 bg-[#8B9474] text-white px-6 py-2.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold hover:bg-[#727B5C] transition-all"
                    >
                      Browse Coffees
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div
                        key={`${item.product.id}-${item.grind}-${index}`}
                        className="flex gap-4 p-3.5 bg-white rounded-[16px] border border-[#E6E2DC] shadow-sm"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-[12px] bg-[#F5F2ED] shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-serif font-light text-sm text-[#4A443F] truncate">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-[#4A443F]/40 hover:text-[#D4A373] p-1 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <span className="text-xs text-[#8B9474] font-medium block mt-0.5">
                              Grind: {item.grind}
                            </span>
                          </div>

                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center border border-[#E6E2DC] rounded-full bg-[#F5F2ED]">
                              <button
                                onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                                className="px-2.5 py-0.5 text-xs text-[#4A443F] font-bold hover:bg-[#E6E2DC] rounded-l-full"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-bold text-[#4A443F]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                                className="px-2.5 py-0.5 text-xs text-[#4A443F] font-bold hover:bg-[#E6E2DC] rounded-r-full"
                              >
                                +
                              </button>
                            </div>
                            <span className="font-price-display font-bold text-sm text-[#D4A373]">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Checkout Form Step */}
            {checkoutStep === 'checkout' && (
              <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4 animate-fade-in">
                <h4 className="font-headline-md text-lg text-[#4A443F] font-serif font-light mb-2">
                  Delivery Details (Singapore)
                </h4>

                <div>
                  <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-1 font-bold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Tan"
                    className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] focus:outline-none focus:border-[#8B9474]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-1 font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] focus:outline-none focus:border-[#8B9474]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-1 font-bold">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street name & unit number"
                    className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] focus:outline-none focus:border-[#8B9474]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-1 font-bold">
                      City
                    </label>
                    <input
                      type="text"
                      disabled
                      value="Singapore"
                      className="w-full bg-[#F5F2ED] border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-label-caps text-[#4A443F] uppercase tracking-wider mb-1 font-bold">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="e.g. 238888"
                      className="w-full bg-white border border-[#E6E2DC] rounded-full px-4 py-2.5 text-sm text-[#4A443F] focus:outline-none focus:border-[#8B9474]"
                    />
                  </div>
                </div>

                <div className="p-4 bg-[#F5F2ED] rounded-[16px] border border-[#E6E2DC] text-xs text-[#4A443F] space-y-1 mt-4">
                  <div className="font-bold text-[#4A443F] flex justify-between">
                    <span>Order Summary ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Singapore Courier Delivery</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-[#D4A373] pt-2 border-t border-[#E6E2DC]">
                    <span>Total Payable</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </form>
            )}

            {/* Order Success Step */}
            {checkoutStep === 'success' && (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 animate-fade-in">
                <div className="bg-[#EBF0E6] p-4 rounded-full text-[#8B9474] mb-4">
                  <CheckCircle2 className="w-10 h-10 text-[#D4A373]" />
                </div>
                <h4 className="font-headline-md text-2xl text-[#4A443F] font-serif font-light">
                  Order Confirmed!
                </h4>
                <p className="text-sm text-[#4A443F]/80 mt-2 max-w-xs leading-relaxed">
                  Thank you, <span className="font-bold text-[#4A443F]">{formData.name}</span>. Your coffee beans will be freshly roasted &amp; dispatched to <span className="font-bold text-[#4A443F]">{formData.address}</span>.
                </p>
                <div className="mt-6 p-4 bg-[#F5F2ED] rounded-[16px] text-xs text-left w-full space-y-1.5 border border-[#E6E2DC]">
                  <span className="font-bold text-[#4A443F] block mb-1">Roast &amp; Ship Schedule:</span>
                  <p>• Roasted fresh at our Singapore Roastery within 24h.</p>
                  <p>• Dispatch estimate: Next business morning.</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {cart.length > 0 && checkoutStep === 'cart' && (
            <div className="p-6 bg-[#F5F2ED] border-t border-[#E6E2DC] space-y-3">
              <div className="space-y-1 text-sm text-[#4A443F]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#4A443F]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Delivery</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-[#D4A373] pt-2 border-t border-[#E6E2DC]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full bg-[#D4A373] hover:bg-[#BA8C5E] text-white py-3.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {checkoutStep === 'checkout' && (
            <div className="p-6 bg-[#F5F2ED] border-t border-[#E6E2DC] flex gap-3">
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="w-1/3 bg-[#E6E2DC] text-[#4A443F] py-3 rounded-full font-label-caps text-xs uppercase tracking-wider font-bold"
              >
                Back
              </button>
              <button
                type="submit"
                form="checkout-form"
                className="w-2/3 bg-[#8B9474] hover:bg-[#727B5C] text-white py-3 rounded-full font-label-caps text-xs uppercase tracking-wider font-bold transition-all shadow-md"
              >
                Pay ${total.toFixed(2)}
              </button>
            </div>
          )}

          {checkoutStep === 'success' && (
            <div className="p-6 bg-[#F5F2ED] border-t border-[#E6E2DC]">
              <button
                onClick={handleFinish}
                className="w-full bg-[#8B9474] text-white py-3 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold hover:bg-[#727B5C] transition-all"
              >
                Back to Shop
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
