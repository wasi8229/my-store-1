import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Truck, Gift, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/currency';
import { showToast } from './Toast';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  onOpenCheckout: () => void;
  darkMode: boolean;
  primaryColor: string;
  accentColor: string;
  products: Product[]; // for recommendations
  onQuickView: (p: Product) => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  darkMode,
  primaryColor,
  accentColor,
  products,
  onQuickView
}: CartSidebarProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [zipCode, setZipCode] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);

  // Subtotal calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * (appliedDiscount / 100);
  const shippingCost = subtotal > 27800 ? 0 : (shippingMethod === 'express' ? 4170 : 1390);
  const total = subtotal - discountAmount + shippingCost;

  // Coupon apply
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'VERDANT15') {
      setAppliedDiscount(15);
      showToast('15% OFF Coupon Applied successfully!');
    } else {
      showToast('Invalid Coupon Code! Try "VERDANT15" for a 15% discount.', 'error');
    }
  };

  // Shipping estimation
  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode) return;
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      showToast(`Shipping calculated for Zip Code ${zipCode}. Standard: ${formatPKR(1390)} (Free above ${formatPKR(27800)}), Express: ${formatPKR(4170)}`);
    }, 1000);
  };

  // Estimated delivery calculation (3 days for standard, 1 day for express)
  const getEstimatedDate = () => {
    const today = new Date();
    const daysToAdd = shippingMethod === 'express' ? 1 : 3;
    today.setDate(today.getDate() + daysToAdd);
    return today.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9999] flex justify-end animate-fade-in">
      {/* Click outside backdrop to close */}
      <div className="flex-1" onClick={onClose} />

      <div 
        className={`w-full max-w-md h-full shadow-2xl flex flex-col transition-all border-l ${
          darkMode 
            ? 'bg-stone-950 text-stone-100 border-stone-800' 
            : 'bg-[#FDFBF7] text-stone-900 border-stone-200'
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-500/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="text-amber-500" size={18} />
            <h2 className="text-base font-bold uppercase tracking-wider font-sans">
              Your Sliding Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-500/10 text-stone-400 hover:text-stone-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable contents */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Cart Items list */}
          {cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <ShoppingBag size={48} className="mx-auto text-stone-400 opacity-30 animate-bounce" />
              <p className="text-sm text-stone-500">Your cart is empty.</p>
              <button
                onClick={onClose}
                className="text-xs font-semibold px-4 py-2 rounded-full text-white transition hover:scale-105"
                style={{ backgroundColor: primaryColor }}
              >
                Go Shop Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.product.id} 
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    darkMode ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200'
                  }`}
                >
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    className="w-12 h-12 rounded-lg object-cover bg-stone-100/10 cursor-pointer"
                    onClick={() => onQuickView(item.product)}
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1">
                    <h4 
                      onClick={() => onQuickView(item.product)}
                      className="text-xs font-bold font-sans cursor-pointer hover:text-amber-500 truncate max-w-[150px]"
                    >
                      {item.product.name}
                    </h4>
                    <span className="text-[10px] text-stone-400 font-serif italic block mb-1">
                      {item.product.scientificName}
                    </span>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                        className="bg-stone-500/10 text-xs w-5 h-5 rounded flex items-center justify-center hover:bg-stone-500/20"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold font-mono text-stone-300">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="bg-stone-500/10 text-xs w-5 h-5 rounded flex items-center justify-center hover:bg-stone-500/20"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right flex flex-col justify-between items-end h-full">
                    <span className="text-xs font-bold font-mono text-amber-500">
                      {formatPKR(item.product.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-stone-500 hover:text-[#D62828] p-1 rounded-full transition mt-2"
                      title="Delete Item"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cart Utilities only when items exist */}
          {cartItems.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-stone-500/10">
              
              {/* 1. Dynamic Coupon form */}
              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 font-mono flex items-center space-x-1.5">
                  <Tag size={12} className="text-amber-500" />
                  <span>APPLY PROMO COUPON</span>
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. VERDANT15)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none border border-transparent focus:border-amber-500/30"
                  />
                  <button
                    type="submit"
                    className="text-stone-950 font-bold px-4 py-2 rounded-lg text-xs transition uppercase hover:opacity-90"
                    style={{ backgroundColor: accentColor }}
                  >
                    Apply
                  </button>
                </div>
                {appliedDiscount > 0 && (
                  <span className="text-[10px] text-emerald-500 font-bold font-mono block">
                    ✓ Code Active! Saved 15% off products subtotal.
                  </span>
                )}
              </form>

              {/* 2. Shipping calculator */}
              <form onSubmit={handleCalculateShipping} className="space-y-1.5 pt-2 border-t border-stone-500/10">
                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 font-mono flex items-center space-x-1.5">
                  <Truck size={12} className="text-amber-500" />
                  <span>SHIPPING CALCULATOR</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="ZIP / Postal Code"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                  />
                  <select
                    value={shippingMethod}
                    onChange={(e) => setShippingMethod(e.target.value as any)}
                    className="bg-stone-500/10 text-xs px-2 py-2 rounded-lg focus:outline-none"
                  >
                    <option value="standard">Standard (3-5 days)</option>
                    <option value="express">Express (1 day) +{formatPKR(4170)}</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={isCalculating}
                  className="w-full bg-stone-500/10 hover:bg-stone-500/20 text-stone-300 py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider transition flex items-center justify-center space-x-1"
                >
                  {isCalculating ? (
                    <RefreshCw size={12} className="animate-spin" />
                  ) : (
                    <span>Update Shipping Quote</span>
                  )}
                </button>
              </form>

              {/* 3. Gift Note */}
              <div className="space-y-1.5 pt-2 border-t border-stone-500/10">
                <label className="text-[10px] font-bold uppercase tracking-widest text-stone-400 font-mono flex items-center space-x-1.5">
                  <Gift size={12} className="text-amber-500" />
                  <span>ADD GIFT NOTE (OPTIONAL)</span>
                </label>
                <textarea
                  placeholder="Type message to recipient..."
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              {/* 4. Estimated Delivery */}
              <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-center space-x-3 text-xs">
                <Truck size={16} className="text-amber-500 shrink-0" />
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Estimated Delivery</span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">
                    Arrives by {getEstimatedDate()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Cross-selling Recommendations */}
          <div className="pt-4 border-t border-stone-500/10 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 font-mono block">
              RECOMMENDED HEALTH BOOSTERS
            </span>
            <div className="grid grid-cols-2 gap-3">
              {products.slice(0, 2).map((prod) => (
                <div 
                  key={prod.id} 
                  onClick={() => onQuickView(prod)}
                  className="p-2.5 rounded-xl bg-stone-500/5 hover:bg-stone-500/10 border border-stone-500/5 cursor-pointer text-left transition"
                >
                  <img src={prod.images[0]} alt="" className="w-10 h-10 object-contain mx-auto mb-1 rounded" referrerPolicy="no-referrer" />
                  <div className="text-[10px] font-bold truncate">{prod.name}</div>
                  <div className="text-[10px] text-amber-500 font-mono font-bold">{formatPKR(prod.price)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Totals & Checkout Panel */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-stone-500/10 border-t border-stone-500/10 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-500 dark:text-stone-400">
                <span>Subtotal</span>
                <span className="font-mono">{formatPKR(subtotal)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-500 font-semibold font-mono">
                  <span>Promo (15% OFF)</span>
                  <span>-{formatPKR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500 dark:text-stone-400">
                <span>Shipping ({shippingMethod === 'standard' ? 'Standard' : 'Express'})</span>
                <span className="font-mono">{shippingCost === 0 ? 'FREE' : formatPKR(shippingCost)}</span>
              </div>
              <div className="h-px bg-stone-500/20 my-2" />
              <div className="flex justify-between text-sm font-bold text-stone-900 dark:text-white">
                <span>Total Amount</span>
                <span className="font-mono text-amber-500">{formatPKR(total)}</span>
              </div>
            </div>

            <button
              onClick={onOpenCheckout}
              className="w-full text-stone-950 font-bold py-3 rounded-xl text-xs transition uppercase flex items-center justify-center space-x-2 shadow-lg hover:opacity-90 active:scale-95 cursor-pointer"
              style={{ backgroundColor: accentColor }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
