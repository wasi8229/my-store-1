import React, { useState } from 'react';
import { X, User, LogOut, Package, Heart, Download, Bell, MapPin, UserCheck, Shield, Key, Eye, Settings } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/currency';
import { showToast } from './Toast';

interface AccountPagesProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdminPanel: () => void;
  darkMode: boolean;
  primaryColor: string;
  accentColor: string;
  wishlist: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

export default function AccountPages({
  isOpen,
  onClose,
  onOpenAdminPanel,
  darkMode,
  primaryColor,
  accentColor,
  wishlist,
  onRemoveFromWishlist,
  onQuickView,
  onAddToCart
}: AccountPagesProps) {
  // Screens: 'login' | 'signup' | 'forgot' | 'dashboard'
  const [screen, setScreen] = useState<'login' | 'signup' | 'forgot' | 'dashboard'>('login');
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses' | 'downloads' | 'notifications'>('profile');

  // Input states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sample data
  const [userProfile, setUserProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    memberSince: "New Member"
  });

  const orders = [
    { id: "ORD-9881", date: "2026-07-01", status: "Delivered", total: 28912, items: "Aura Glow Skin Nectar (x2)" },
    { id: "ORD-4512", date: "2026-06-12", status: "In Transit", total: 10842, items: "Vital Root Elixir for Hair (x1)" }
  ];

  const ebooks = [
    { id: "dl-1", title: "The Herbal Apothecary: 50 Traditional Healing Recipes", size: "4.8 MB", format: "PDF" },
    { id: "dl-2", title: "Complete Guide to Clean Skin Dietetics", size: "1.2 MB", format: "EPUB" }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setScreen('dashboard');
    showToast("Login Successful! Welcome back.");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setScreen('dashboard');
    showToast("Account Created! You are now signed in.");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div 
        className={`w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col transition-all max-h-[88vh] ${
          darkMode ? 'bg-stone-950 text-stone-100 border border-stone-800' : 'bg-[#FDFBF7] text-stone-900 border border-stone-200'
        }`}
      >
        {/* Header */}
        <div className="p-4 md:px-6 border-b border-stone-500/10 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest text-amber-500 font-mono flex items-center space-x-1.5">
            <User size={16} />
            <span>User Account Portal</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-500/10 text-stone-400 hover:text-stone-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* 1. LOGIN SCREEN */}
        {screen === 'login' && (
          <div className="p-8 max-w-sm mx-auto w-full space-y-6 animate-fade-in relative">
            <div className="text-center space-y-1">
              <h4 className="text-lg font-bold">Secure Sign In</h4>
              <p className="text-xs text-stone-400">Sign in with your email and password to continue.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 uppercase tracking-wider block font-mono">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 uppercase tracking-wider block font-mono">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full text-stone-950 font-bold py-2.5 rounded-xl text-xs transition uppercase"
                style={{ backgroundColor: accentColor }}
              >
                Sign In
              </button>
            </form>

            <div className="text-center text-xs space-y-1 text-stone-400">
              <p>Don't have an account? <button onClick={() => setScreen('signup')} className="text-amber-500 hover:underline">Register here</button></p>
              <p><button onClick={() => setScreen('forgot')} className="text-stone-500 hover:underline">Forgot password details?</button></p>
            </div>

            {/* Admin Control Center Access */}
            <button
              onClick={onOpenAdminPanel}
              className="absolute bottom-4 right-2 bg-stone-900 text-white p-3.5 rounded-full shadow-2xl hover:bg-stone-800 transition-all hover:rotate-45 flex items-center justify-center border border-white/20"
              title="Admin Control Center"
            >
              <Settings size={22} className="text-amber-400" />
              <span className="absolute -top-1 -right-1 bg-red-600 text-[9px] px-1 py-0.5 rounded-full text-white font-mono font-bold animate-pulse">
                LIVE
              </span>
            </button>
          </div>
        )}

        {/* 2. SIGNUP SCREEN */}
        {screen === 'signup' && (
          <div className="p-8 max-w-sm mx-auto w-full space-y-6 animate-fade-in">
            <div className="text-center space-y-1">
              <h4 className="text-lg font-bold">Create Member Profile</h4>
              <p className="text-xs text-stone-400">Join Verdant Aura luxury health club today.</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
              />
              <input
                type="email"
                placeholder="Primary Email Address"
                required
                className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
              />
              <input
                type="password"
                placeholder="Create Password"
                required
                className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
              />

              <button
                type="submit"
                className="w-full text-stone-950 font-bold py-2.5 rounded-xl text-xs transition uppercase pt-2"
                style={{ backgroundColor: accentColor }}
              >
                Create Account
              </button>
            </form>

            <p className="text-center text-xs text-stone-400">
              Already registered? <button onClick={() => setScreen('login')} className="text-amber-500 hover:underline">Sign in</button>
            </p>
          </div>
        )}

        {/* 3. FORGOT PASSWORD */}
        {screen === 'forgot' && (
          <div className="p-8 max-w-sm mx-auto w-full space-y-5 animate-fade-in">
            <h4 className="text-base font-bold text-center">Reset Password</h4>
            <p className="text-xs text-stone-400 leading-relaxed text-center">
              Type your registered email below. We will forward reset instructions securely back to you.
            </p>
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-stone-500/10 text-xs px-3 py-2 rounded-lg focus:outline-none"
            />
            <button
              onClick={() => { showToast("Reset instructions dispatched successfully!"); setScreen('login'); }}
              className="w-full text-stone-950 font-bold py-2.5 rounded-xl text-xs transition uppercase"
              style={{ backgroundColor: accentColor }}
            >
              Reset Credentials
            </button>
          </div>
        )}

        {/* 4. MULTI-TAB DASHBOARD SCREEN */}
        {screen === 'dashboard' && (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
            {/* Sidebar navigation */}
            <div className="md:col-span-3 bg-stone-500/5 p-4 border-r border-stone-500/10 flex flex-col justify-between">
              <div className="space-y-1.5 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'profile' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <UserCheck size={14} />
                  <span>Profile Settings</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'orders' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <Package size={14} />
                  <span>Order Tracking</span>
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'wishlist' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <Heart size={14} />
                  <span>Your Wishlist ({wishlist.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'addresses' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <MapPin size={14} />
                  <span>Addresses</span>
                </button>
                <button
                  onClick={() => setActiveTab('downloads')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'downloads' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <Download size={14} />
                  <span>eBook Downloads</span>
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-2 transition ${
                    activeTab === 'notifications' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100 hover:bg-stone-500/10'
                  }`}
                >
                  <Bell size={14} />
                  <span>Notifications</span>
                </button>
              </div>

              {/* Logout button */}
              <button
                onClick={() => setScreen('login')}
                className="w-full text-left text-xs text-[#D62828] hover:bg-[#D62828]/10 py-2 px-3 rounded-lg flex items-center space-x-2 transition font-bold"
              >
                <LogOut size={14} />
                <span>Sign Out Account</span>
              </button>
            </div>

            {/* Tab Contents Area */}
            <div className="md:col-span-9 p-6 overflow-y-auto max-h-[550px] space-y-4">
              
              {/* Profile Details tab */}
              {activeTab === 'profile' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Profile Configurations</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-stone-400">Full Name</label>
                      <input
                        type="text"
                        value={userProfile.name}
                        onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                        className="w-full bg-stone-500/10 px-3 py-2 rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-stone-400">Primary Email</label>
                      <input
                        type="email"
                        value={userProfile.email}
                        onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                        className="w-full bg-stone-500/10 px-3 py-2 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-stone-400">Mobile Number</label>
                      <input
                        type="text"
                        value={userProfile.phone}
                        onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                        className="w-full bg-stone-500/10 px-3 py-2 rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-stone-400">Loyalty Status</label>
                      <div className="px-3 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold rounded-lg uppercase tracking-wide">
                        🏆 GOLD MEDIC LEVEL
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => showToast("Profile details saved securely!")}
                    className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-lg transition"
                  >
                    Save Changes
                  </button>
                </div>
              )}

              {/* Orders history list */}
              {activeTab === 'orders' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Order History ({orders.length})</h4>
                  <div className="space-y-2">
                    {orders.map((ord) => (
                      <div key={ord.id} className="p-4 rounded-xl border border-stone-500/10 bg-stone-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-amber-500">{ord.id}</span>
                            <span className="text-stone-400">•</span>
                            <span className="text-stone-400">{ord.date}</span>
                          </div>
                          <p className="text-stone-300 font-sans mt-1">{ord.items}</p>
                        </div>

                        <div className="flex items-center space-x-3 justify-between sm:justify-end">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500 animate-pulse'
                          }`}>
                            {ord.status.toUpperCase()}
                          </span>
                          <span className="font-mono font-bold text-amber-500">{formatPKR(ord.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Wishlist management inside Dashboard */}
              {activeTab === 'wishlist' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Your Saved Herbals ({wishlist.length})</h4>
                  {wishlist.length === 0 ? (
                    <p className="text-stone-400 font-sans">No items currently in wishlist.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {wishlist.map((prod) => (
                        <div key={prod.id} className="p-3 rounded-xl border border-stone-500/10 flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <img src={prod.images[0]} alt="" className="w-10 h-10 object-cover rounded" referrerPolicy="no-referrer" />
                            <div>
                              <div className="font-bold truncate max-w-[120px]">{prod.name}</div>
                              <div className="text-amber-500 font-mono font-bold">{formatPKR(prod.price)}</div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => onAddToCart(prod)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white p-1 rounded transition"
                              title="Add to Cart"
                            >
                              +
                            </button>
                            <button
                              onClick={() => onRemoveFromWishlist(prod)}
                              className="text-stone-400 hover:text-[#D62828] p-1 rounded"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Addresses editable */}
              {activeTab === 'addresses' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Saved Shipping Addresses</h4>
                  <div className="p-4 rounded-xl border border-stone-500/10 bg-stone-500/5 space-y-2">
                    <div className="font-bold flex justify-between">
                      <span>Home Delivery (Primary)</span>
                      <span className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">Active</span>
                    </div>
                    <p className="text-stone-400">{userProfile.address}, {userProfile.city} - {userProfile.zip}</p>
                    <button
                      onClick={() => showToast("Simulating address editing form.")}
                      className="text-amber-500 hover:underline hover:text-amber-400"
                    >
                      Edit Address Parameters
                    </button>
                  </div>
                </div>
              )}

              {/* Downloads tab */}
              {activeTab === 'downloads' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Health eBooks & Recipes</h4>
                  <div className="divide-y divide-stone-500/10">
                    {ebooks.map((dl) => (
                      <div key={dl.id} className="py-2.5 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-stone-200">{dl.title}</div>
                          <span className="text-[10px] text-stone-400">{dl.size} • {dl.format} format</span>
                        </div>
                        <button
                          onClick={() => showToast(`Starting download of file: ${dl.title}`)}
                          className="text-amber-500 hover:text-amber-400 font-mono text-xs hover:underline flex items-center space-x-1"
                        >
                          <Download size={13} />
                          <span>Download</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notifications configuration */}
              {activeTab === 'notifications' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  <h4 className="text-sm font-bold">Communication Notifications</h4>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span>SMS Shipping Alerts</span>
                      <input type="checkbox" defaultChecked className="accent-amber-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Weekly Wellness Saffron newsletters</span>
                      <input type="checkbox" defaultChecked className="accent-amber-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Flash Sale Alerts</span>
                      <input type="checkbox" defaultChecked className="accent-amber-500" />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
