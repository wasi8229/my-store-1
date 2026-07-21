import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Landmark, DollarSign, ArrowRight, ArrowLeft } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/currency';
import { showToast } from './Toast';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
  darkMode: boolean;
  primaryColor: string;
  accentColor: string;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
  darkMode,
  primaryColor,
  accentColor
}: CheckoutModalProps) {
  const [checkoutStep, setCheckoutStep] = useState<'method' | 'address' | 'payment' | 'completed'>('method');
  
  // Forms state
  const [isGuest, setIsGuest] = useState(true);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  // Payment states
  const [paymentType, setPaymentType] = useState<'card' | 'cod' | 'paypal'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 27800 ? 0 : 1390;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('completed');
  };

  const handleFinish = () => {
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div 
        className={`w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col transition-all max-h-[92vh] ${
          darkMode ? 'bg-stone-950 text-stone-100 border border-stone-800' : 'bg-[#FDFBF7] text-stone-900 border border-stone-200'
        }`}
      >
        {/* Header */}
        <div className="p-4 md:px-6 border-b border-stone-500/10 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest text-amber-500 font-mono">
            Secure Checkout
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-500/10 text-stone-400 hover:text-stone-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* PROGRESS BAR WIDGET */}
        {checkoutStep !== 'completed' && (
          <div className="px-6 pt-5 pb-3 bg-stone-500/5 border-b border-stone-500/10">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-400 mb-2">
              <span className={checkoutStep === 'method' ? 'text-amber-500' : ''}>1. Method</span>
              <span className={checkoutStep === 'address' ? 'text-amber-500' : ''}>2. Delivery</span>
              <span className={checkoutStep === 'payment' ? 'text-amber-500' : ''}>3. Payment</span>
            </div>
            {/* Real Progress bar slider */}
            <div className="w-full bg-stone-700 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 transition-all duration-300"
                style={{
                  width: checkoutStep === 'method' ? '33.3%' : checkoutStep === 'address' ? '66.6%' : '100%'
                }}
              />
            </div>
          </div>
        )}

        {/* Content Wizard */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* STEP 1: GUEST VS LOGIN SELECTOR */}
          {checkoutStep === 'method' && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center space-y-2">
                <h4 className="text-base font-bold">Choose your Checkout Method</h4>
                <p className="text-xs text-stone-400">Login to save your health progress or proceed instantly as our guest.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Guest Box */}
                <div 
                  onClick={() => setIsGuest(true)}
                  className={`p-5 rounded-2xl border cursor-pointer transition text-left space-y-3 ${
                    isGuest ? 'border-amber-500 bg-amber-500/5' : 'border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">Fast Guest Checkout</span>
                    <input type="radio" checked={isGuest} onChange={() => {}} className="accent-amber-500" />
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed">No account creation required. Instant order processing and direct tracking updates.</p>
                </div>

                {/* Member Login Box */}
                <div 
                  onClick={() => {
                    setIsGuest(false);
                    // Switch to member mode without any pre-filled suggestions or alerts
                  }}
                  className={`p-5 rounded-2xl border cursor-pointer transition text-left space-y-3 ${
                    !isGuest ? 'border-amber-500 bg-amber-500/5' : 'border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">Sign-in Member Profile</span>
                    <input type="radio" checked={!isGuest} onChange={() => {}} className="accent-amber-500" />
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed">Load saved delivery parameters, track rewards, and accumulate herbal vital coins.</p>
                </div>
              </div>

              {/* Guest Email Field */}
              <div className="space-y-2 max-w-md mx-auto pt-4 border-t border-stone-900">
                <label className="text-xs uppercase tracking-wider text-stone-400">Primary Contact Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => {
                    if (email.trim() === '') {
                      showToast("Please type a valid email first to receive order tracking updates!", "error");
                      return;
                    }
                    setCheckoutStep('address');
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs transition uppercase flex items-center space-x-1.5"
                >
                  <span>Continue to Delivery</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ADDRESS FORMS */}
          {checkoutStep === 'address' && (
            <div className="space-y-4 animate-fade-in">
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-500 font-mono">
                Delivery Address Parameters
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-400">Full Recipient Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Your Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-400">Active Mobile Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-400">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="House #, Street Address, Colony"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-400">City</label>
                  <input
                    type="text"
                    required
                    placeholder="Sahiwal / Lahore / Karachi"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-400">Postal / ZIP Code</label>
                  <input
                    type="text"
                    required
                    placeholder="57000"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <button
                  onClick={() => setCheckoutStep('method')}
                  className="bg-stone-500/10 hover:bg-stone-500/20 text-stone-300 font-semibold px-4 py-2.5 rounded-xl text-xs transition flex items-center space-x-1.5"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => {
                    if (!fullName || !phone || !address || !city) {
                      showToast("Please fill all required delivery parameters!", "error");
                      return;
                    }
                    setCheckoutStep('payment');
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs transition uppercase flex items-center space-x-1.5"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD UI & ORDER SUMMARY */}
          {checkoutStep === 'payment' && (
            <form onSubmit={handlePlaceOrder} className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Left side: Payment selector */}
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block font-mono">Select Payment Gateway</span>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentType('card')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1.5 text-xs font-medium transition ${
                        paymentType === 'card' ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-stone-800'
                      }`}
                    >
                      <CreditCard size={18} />
                      <span>Debit/Credit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('paypal')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1.5 text-xs font-medium transition ${
                        paymentType === 'paypal' ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-stone-800'
                      }`}
                    >
                      <Landmark size={18} />
                      <span>PayPal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('cod')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1.5 text-xs font-medium transition ${
                        paymentType === 'cod' ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-stone-800'
                      }`}
                    >
                      <DollarSign size={18} />
                      <span>COD</span>
                    </button>
                  </div>

                  {/* Payment Sub-forms */}
                  {paymentType === 'card' && (
                    <div className="space-y-3 bg-stone-500/5 p-4 rounded-xl border border-stone-500/10 animate-fade-in">
                      <div className="space-y-1.5">
                        <label className="text-[11px] text-stone-400">Card Number</label>
                        <input
                          type="text"
                          required
                          placeholder="4111 2222 3333 4444"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-stone-950 text-white placeholder-stone-500 border border-stone-800 px-3 py-2 text-xs rounded"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] text-stone-400">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            required
                            placeholder="12/28"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-stone-950 text-white placeholder-stone-500 border border-stone-800 px-3 py-2 text-xs rounded"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[11px] text-stone-400">CVV</label>
                          <input
                            type="password"
                            required
                            placeholder="***"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full bg-stone-950 text-white placeholder-stone-500 border border-stone-800 px-3 py-2 text-xs rounded"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentType === 'paypal' && (
                    <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10 text-xs text-stone-400 leading-relaxed text-center animate-fade-in">
                      Clicking "Confirm" below will forward your session to securely authenticate with PayPal.
                    </div>
                  )}

                  {paymentType === 'cod' && (
                    <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-xs text-emerald-400 leading-relaxed text-center animate-fade-in">
                      ✓ Cash on Delivery active. Please prepare exactly <strong>{formatPKR(total)}</strong> in cash at your doorstep!
                    </div>
                  )}
                </div>

                {/* Right side: Detailed Order Summary receipt */}
                <div className="md:col-span-5 bg-stone-500/5 p-4 rounded-2xl border border-stone-500/10 space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block font-mono">Order Summary</span>
                  
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-xs text-stone-400">
                        <span className="truncate max-w-[120px]">{item.product.name} (x{item.quantity})</span>
                        <span className="font-mono">{formatPKR(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-stone-500/20 pt-2.5 space-y-1.5 text-xs">
                    <div className="flex justify-between text-stone-400">
                      <span>Subtotal</span>
                      <span className="font-mono">{formatPKR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Shipping</span>
                      <span className="font-mono">{formatPKR(shipping)}</span>
                    </div>
                    <div className="h-px bg-stone-500/20 my-1" />
                    <div className="flex justify-between text-sm font-bold text-amber-500">
                      <span>Grand Total</span>
                      <span className="font-mono">{formatPKR(total)}</span>
                    </div>
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center space-x-2 text-[10px] text-stone-500 font-medium">
                    <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                    <span>SSL 256-Bit Encrypted Secure Server</span>
                  </div>
                </div>

              </div>

              <div className="flex justify-between pt-6 border-t border-stone-900">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('address')}
                  className="bg-stone-500/10 hover:bg-stone-500/20 text-stone-300 font-semibold px-4 py-2.5 rounded-xl text-xs transition flex items-center space-x-1.5"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl text-xs transition uppercase flex items-center space-x-1.5 shadow-lg shadow-emerald-950/40"
                >
                  <span>Confirm Order Placement</span>
                  <CheckCircle size={14} />
                </button>
              </div>
            </form>
          )}

          {/* COMPLETED SUCCESS SCREEN */}
          {checkoutStep === 'completed' && (
            <div className="text-center py-8 space-y-5 animate-scale-up">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle size={36} className="animate-pulse" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold">Your Order is Placed!</h3>
                <p className="text-xs text-stone-400">Order ID: <strong className="font-mono text-amber-400">VA-{(Math.random() * 1000000).toFixed(0)}</strong></p>
                <p className="text-xs text-stone-500 leading-relaxed max-w-sm mx-auto">
                  A verification receipt and tracking information was forwarded to <strong className="text-stone-300">{email || 'your email'}</strong>. Your premium herbal items are being packed under cold scientific laboratory parameters!
                </p>
              </div>

              <div className="bg-stone-500/5 p-4 rounded-xl border border-stone-500/10 text-xs text-stone-400 max-w-sm mx-auto text-left space-y-1 font-sans">
                <div><strong>Recipient Name:</strong> {fullName}</div>
                <div><strong>Delivery Address:</strong> {address}, {city}</div>
                <div><strong>Mobile Phone:</strong> {phone}</div>
                <div><strong>Estimated Arrival:</strong> 1-3 Business Days</div>
              </div>

              <button
                onClick={handleFinish}
                className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs transition uppercase"
              >
                Return to Shop
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
