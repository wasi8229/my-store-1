import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, GitCompare, User, Globe, Moon, Sun, Sparkles, Filter, ChevronDown, Check, ArrowRight, Play } from 'lucide-react';
import { Product, Category } from '../types';
import { formatPKR } from '../utils/currency';

interface NavbarProps {
  siteName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  categories: Category[];
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  wishlistCount: number;
  compareCount: number;
  onOpenWishlist: () => void;
  onOpenCompare: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onSelectCategory: (categoryId: string | null) => void;
  products: Product[];
  onQuickView: (product: Product) => void;
}

export default function Navbar({
  siteName,
  tagline,
  primaryColor,
  secondaryColor,
  accentColor,
  categories,
  cartCount,
  onOpenCart,
  onOpenAccount,
  wishlistCount,
  compareCount,
  onOpenWishlist,
  onOpenCompare,
  darkMode,
  onToggleDarkMode,
  onSelectCategory,
  products,
  onQuickView
}: NavbarProps) {
  // Navigation Search & AI Search UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'UR'>('EN');
  const [activeMegaMenu, setActiveMegaMenu] = useState(false);

  // AI Search Mock Database
  const popularSearches = ["Saffron Skin Nectar", "Rosmarinus Root Elixir", "ImmunoShield Gold", "Matcha Superfood"];
  const recentSearches = ["Ashwagandha Capsule", "Skin glowing nectar"];
  const searchSuggestions = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 w-full z-50 flex flex-col transition-all">
      {/* 1. TOP PROMO BANNER (Red Discount Bar as requested: "discount bar (e.g: 15% off) wo red hu") */}
      <div className="w-full bg-[#D62828] text-white py-2 text-center text-xs font-semibold tracking-wider flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 md:space-x-2 px-4 shadow-sm animate-pulse-slow">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="bg-white text-[#D62828] text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-tight animate-bounce shrink-0">
            15% OFF
          </span>
          <span className="leading-snug">
            SUMMER HEALING EVENT: Use Code <strong className="underline font-mono">VERDANT15</strong> for 15% OFF + Free Express Shipping!
          </span>
        </div>
        <div className="flex items-center space-x-1 md:pl-4 md:border-l border-white/20 text-[10px] uppercase font-mono tracking-widest text-amber-200">
          <span>Ends in: 14h 22m</span>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION (Glassmorphic Transparent background) */}
      <nav className={`w-full transition-all duration-300 ${
        darkMode 
          ? 'bg-stone-950/80 border-b border-stone-800' 
          : 'bg-[#F9F6EE]/90 border-b border-stone-200'
      } backdrop-blur-xl shadow-xs py-3 px-4 md:px-8`}>
        <div className="max-w-7xl mx-auto relative flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2 shrink-0 cursor-pointer" onClick={() => onSelectCategory(null)}>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-serif font-bold text-lg shadow-md transition transform hover:rotate-12"
              style={{ backgroundColor: primaryColor }}
            >
              V
            </div>
            <div>
              <span 
                className="text-lg md:text-xl font-bold font-sans tracking-tight block"
                style={{ color: darkMode ? '#FFFFFF' : '#222222' }}
              >
                {siteName}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-stone-400 block -mt-1 font-mono">
                {tagline}
              </span>

              {/* Controls row moved here, below the tagline */}
              <div
                className="flex items-center space-x-2 md:space-x-3 mt-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Lang Switcher */}
                <button
                  onClick={() => setSelectedLanguage(l => l === 'EN' ? 'UR' : 'EN')}
                  className={`text-xs font-mono tracking-widest font-semibold px-2 py-1 rounded border transition ${
                    darkMode ? 'text-stone-300 border-stone-800 hover:bg-stone-800' : 'text-stone-800 border-stone-300 hover:bg-stone-200'
                  }`}
                  title="Change Language"
                >
                  {selectedLanguage}
                </button>

                {/* Dark Mode toggle */}
                <button
                  onClick={onToggleDarkMode}
                  className={`p-1.5 rounded-full transition ${
                    darkMode ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-800 hover:bg-stone-200'
                  }`}
                  title="Toggle Theme Mode"
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {/* Wishlist Icon */}
                <button
                  onClick={onOpenWishlist}
                  className={`p-1.5 rounded-full relative transition ${
                    darkMode ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-800 hover:bg-stone-200'
                  }`}
                  title="Wishlist"
                >
                  <Heart size={18} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 font-sans font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                {/* Compare Link */}
                <button
                  onClick={onOpenCompare}
                  className={`p-1.5 rounded-full relative transition ${
                    darkMode ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-800 hover:bg-stone-200'
                  }`}
                  title="Compare Products"
                >
                  <GitCompare size={18} />
                  {compareCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 font-sans font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                      {compareCount}
                    </span>
                  )}
                </button>

                {/* Cart Icon */}
                <button
                  onClick={onOpenCart}
                  className={`p-1.5 rounded-full relative transition ${
                    darkMode ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-800 hover:bg-stone-200'
                  }`}
                  title="Shopping Cart"
                >
                  <ShoppingBag size={18} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#D62828] text-white font-sans font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Account Icon */}
                <button
                  onClick={onOpenAccount}
                  className={`p-1.5 rounded-full transition ${
                    darkMode ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-800 hover:bg-stone-200'
                  }`}
                  title="User Portal / Account"
                >
                  <User size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar / AI Search Container */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[220px] hidden md:block">
            <div className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-full border transition-all ${
              darkMode 
                ? 'bg-stone-900 border-stone-800 text-stone-300 focus-within:border-amber-500/50' 
                : 'bg-white border-stone-300 text-stone-700 focus-within:border-amber-500/50'
            }`}>
              <Search size={16} className="text-stone-400 shrink-0" />
              <input
                type="text"
                placeholder="Ask Verdant AI Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
                className="w-full bg-transparent text-xs font-medium focus:outline-none placeholder-stone-400"
              />
              <Sparkles size={14} className="text-amber-500 animate-pulse shrink-0" />
            </div>

            {/* AI Search Dropdown Modal */}
            {isSearchFocused && (
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 md:w-[400px] rounded-2xl shadow-2xl p-4 border animate-fade-in ${
                darkMode ? 'bg-stone-900 border-stone-800 text-stone-200' : 'bg-white border-stone-200 text-stone-800'
              }`}>
                {/* Search Query Input */}
                {searchQuery.trim() === '' ? (
                  <div className="space-y-4">
                    {/* Recent */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-2 font-mono">Recent Searches</span>
                      <div className="flex flex-wrap gap-1.5">
                        {recentSearches.map((tag, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSearchQuery(tag)}
                            className="bg-stone-500/10 text-xs px-2.5 py-1 rounded-full text-stone-400 hover:text-amber-500 transition"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Popular */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-2 font-mono">Popular Searches</span>
                      <div className="flex flex-wrap gap-1.5">
                        {popularSearches.map((tag, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSearchQuery(tag)}
                            className="bg-stone-500/10 text-xs px-2.5 py-1 rounded-full text-stone-400 hover:text-amber-500 transition"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Filters */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 block mb-2 font-mono">Smart Health Filter</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => onSelectCategory('skin-care')} className="text-xs p-1.5 rounded-lg border border-stone-500/20 text-left hover:border-amber-500 text-stone-400 hover:text-amber-500 transition flex items-center justify-between">
                          <span>Glowing skin</span>
                          <ArrowRight size={12} />
                        </button>
                        <button onClick={() => onSelectCategory('immunity')} className="text-xs p-1.5 rounded-lg border border-stone-500/20 text-left hover:border-amber-500 text-stone-400 hover:text-amber-500 transition flex items-center justify-between">
                          <span>Immunity booster</span>
                          <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-stone-400 font-mono pb-1 border-b border-stone-800">
                      <span>Instant AI Results ({searchSuggestions.length})</span>
                      <Filter size={10} />
                    </div>

                    {searchSuggestions.length > 0 ? (
                      <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                        {searchSuggestions.slice(0, 4).map((p) => (
                          <div
                            key={p.id}
                            onClick={() => onQuickView(p)}
                            className="p-1.5 rounded-xl hover:bg-stone-500/10 flex items-center justify-between cursor-pointer transition"
                          >
                            <div className="flex items-center space-x-2">
                              <img src={p.images[0]} alt="" className="w-8 h-8 rounded object-cover" referrerPolicy="no-referrer" />
                              <div>
                                <div className="text-xs font-bold text-stone-200">{p.name}</div>
                                <div className="text-[10px] text-stone-400 font-serif italic">{p.scientificName}</div>
                              </div>
                            </div>
                            <span className="text-xs font-mono font-bold text-amber-400">{formatPKR(p.price)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 text-xs text-stone-400 font-sans">
                        No products match your AI query. Try searching <strong className="text-stone-300">"Skin"</strong> or <strong className="text-stone-300">"Immuno"</strong>.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </nav>

      {/* 3. SECONDARY CATEGORY NAV ROW (moved below main bar, above page content) */}
      <div className={`hidden lg:block w-full text-sm font-medium py-2.5 px-4 md:px-8 border-b transition-all ${
        darkMode
          ? 'bg-stone-950/80 border-stone-800'
          : 'bg-[#F9F6EE]/90 border-stone-200'
      } backdrop-blur-xl`}>
      <div className="max-w-7xl mx-auto flex justify-start items-center space-x-8">
        <button
          onClick={() => onSelectCategory(null)}
          className={`hover:text-amber-500 cursor-pointer relative py-1 group transition ${
            darkMode ? 'text-stone-300' : 'text-stone-800'
          }`}
        >
          Home
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
        </button>

        {/* Mega Menu Toggle */}
        <div
          className="relative py-1 cursor-pointer group"
          onMouseEnter={() => setActiveMegaMenu(true)}
          onMouseLeave={() => setActiveMegaMenu(false)}
        >
          <button
            className={`flex items-center space-x-1 hover:text-amber-500 transition ${
              darkMode ? 'text-stone-300' : 'text-stone-800'
            }`}
          >
            <span>Categories</span>
            <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          </button>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />

          {/* Mega Menu Dropdown */}
          {activeMegaMenu && (
            <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] p-6 rounded-2xl shadow-2xl border transition-all duration-300 grid grid-cols-2 gap-4 z-50 ${
              darkMode ? 'bg-stone-900 border-stone-800 text-stone-100' : 'bg-white border-stone-200 text-stone-800'
            }`}>
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono">Herbal Medicine</h4>
                <div className="space-y-1">
                  {categories.slice(0, 5).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setActiveMegaMenu(false);
                      }}
                      className="w-full text-left text-xs py-1.5 px-2 rounded-lg hover:bg-stone-500/10 text-stone-400 hover:text-amber-500 transition font-sans"
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono">Organic Skincare</h4>
                <div className="space-y-1">
                  {categories.slice(5).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setActiveMegaMenu(false);
                      }}
                      className="w-full text-left text-xs py-1.5 px-2 rounded-lg hover:bg-stone-500/10 text-stone-400 hover:text-amber-500 transition font-sans"
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => onSelectCategory("skin-care")}
          className={`hover:text-amber-500 cursor-pointer relative py-1 group transition ${
            darkMode ? 'text-stone-300' : 'text-stone-800'
          }`}
        >
          Skincare
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
        </button>

        <button
          onClick={() => onSelectCategory("supplements")}
          className={`hover:text-amber-500 cursor-pointer relative py-1 group transition ${
            darkMode ? 'text-stone-300' : 'text-stone-800'
          }`}
        >
          Supplements
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
        </button>
      </div>
      </div>
    </header>
  );
}
