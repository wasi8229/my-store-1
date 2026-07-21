import React, { useState } from 'react';
import { X, Heart, ShoppingCart, GitCompare, ChevronLeft, ChevronRight, Play, Star, CheckCircle, HelpCircle } from 'lucide-react';
import { Product, Review } from '../types';
import { formatPKR } from '../utils/currency';
import ThreeProductViewer from './ThreeProductViewer';
import { showToast } from './Toast';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  onAddToCompare: (p: Product) => void;
  darkMode: boolean;
  primaryColor: string;
  accentColor: string;
  initialReviews: Review[];
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  onAddToCompare,
  darkMode,
  primaryColor,
  accentColor,
  initialReviews
}: ProductDetailModalProps) {
  const [activeMedia, setActiveMedia] = useState<'gallery' | '360'>('gallery');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'nutrition' | 'reviews'>('benefits');
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewName, setNewReviewName] = useState('');

  // Handle slide media gallery
  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  // Add customized review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;

    const added: Review = {
      id: `rev-${Date.now()}`,
      userName: `${newReviewName} (Verified Buyer)`,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      verified: true,
      helpfulCount: 0
    };

    setReviews([added, ...reviews]);
    setNewReviewName('');
    setNewReviewComment('');
    showToast('Thank you! Your verified product review has been logged.');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 md:p-6 overflow-y-auto animate-fade-in">
      <div 
        className={`w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col transition-all max-h-[90vh] ${
          darkMode ? 'bg-stone-950 text-stone-100 border border-stone-800' : 'bg-[#FDFBF7] text-stone-900 border border-stone-200'
        }`}
      >
        {/* Header bar */}
        <div className="p-4 md:px-6 border-b border-stone-500/10 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold font-sans flex items-center space-x-2">
              <span className="text-amber-500 font-mono">Product Studio</span>
              <span className="text-stone-400">/</span>
              <span className="truncate max-w-[200px]">{product.name}</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-500/10 text-stone-400 hover:text-stone-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (Images/360 Viewer, Slider, Zoom, Info) - takes 5 cols */}
          <div className="lg:col-span-5 space-y-4">
            {/* View Mode Tabs */}
            <div className="flex bg-stone-500/10 p-1 rounded-xl">
              <button
                onClick={() => setActiveMedia('gallery')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeMedia === 'gallery' ? 'bg-white dark:bg-stone-800 text-amber-500 shadow-sm' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                Photo Gallery ({product.images.length})
              </button>
              <button
                onClick={() => setActiveMedia('360')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                  activeMedia === '360' ? 'bg-white dark:bg-stone-800 text-amber-500 shadow-sm' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                <span>360° Interactive</span>
                <span className="bg-[#D62828] text-white text-[8px] font-bold px-1 rounded-sm animate-pulse">3D</span>
              </button>
            </div>

            {/* Media Area */}
            {activeMedia === 'gallery' ? (
              <div className="relative w-full h-[320px] bg-white dark:bg-stone-900 rounded-2xl overflow-hidden flex items-center justify-center border border-stone-200/40 p-4">
                <img
                  src={product.images[activeImageIdx]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain rounded-xl select-none"
                />

                {/* Left/Right slider controls */}
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-amber-500 hover:text-stone-950 transition"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-amber-500 hover:text-stone-950 transition"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Image Dots indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1 bg-black/40 px-2 py-1 rounded-full">
                  {product.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-1.5 h-1.5 rounded-full transition ${
                        activeImageIdx === idx ? 'bg-amber-500' : 'bg-stone-400/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <ThreeProductViewer
                primaryColor={primaryColor}
                accentColor={accentColor}
                productName={product.name}
                category={product.category}
                labelImageUrl={product.threeDImageUrl}
              />
            )}

            {/* Scientific details */}
            <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-stone-400">SCIENTIFIC RANKING</span>
                <span className="text-amber-500 font-bold">GRADE AAA+ MEDICAL</span>
              </div>
              <h3 className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                {product.scientificName}
              </h3>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed font-sans">
                Formulated using organic, cold-pressed micro-extracts. Laboratory proven with high bioavailability index.
              </p>
            </div>
          </div>

          {/* Right Column (Info, Video, Accordion tabs, directions) - takes 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Split row: Information & Side-by-side Manufacturing video loop as requested! */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Product brief info */}
              <div className="md:col-span-7 space-y-2">
                <span className="text-[10px] tracking-widest font-mono uppercase bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-md font-bold">
                  {product.category.replace('-', ' ')}
                </span>
                <h1 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-white leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="flex items-center text-amber-500">
                    <Star size={14} className="fill-current" />
                    <span className="font-bold ml-1">{product.rating}</span>
                  </div>
                  <span className="text-stone-400">|</span>
                  <span className="text-stone-500 dark:text-stone-400">{product.reviewCount} verified ratings</span>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <span className="text-2xl font-mono font-bold text-amber-500">{formatPKR(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-sm line-through text-stone-500 font-mono">{formatPKR(product.originalPrice)}</span>
                  )}
                  <span className="bg-[#D62828] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                    15% DISCOUNT
                  </span>
                </div>
              </div>

              {/* SIDE-BY-SIDE MANUFACTURING VIDEO (Requested feature!) */}
              <div className="md:col-span-5 bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 flex flex-col justify-end shadow-md relative h-40">
                {/* Video tag loop */}
                <video
                  src={product.mfgVideoUrl || "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4"}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-75"
                />

                {/* Video controls placeholder / aesthetic badge */}
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-[8px] font-mono tracking-widest text-white uppercase px-1.5 py-0.5 rounded">
                  Live Lab
                </div>

                <div className="relative p-2.5 bg-gradient-to-t from-stone-950 to-transparent">
                  <span className="text-[9px] font-bold text-white tracking-wider block font-mono">
                    MANUFACTURING PROCESS
                  </span>
                  <span className="text-[8px] text-amber-400 block font-serif italic">
                    Pure Cold Distillation Loop
                  </span>
                </div>
              </div>
            </div>

            {/* Accordion Tabs for Benefits, Ingredients, Nutrition, Reviews */}
            <div className="space-y-4">
              <div className="flex border-b border-stone-500/10 text-xs font-semibold overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-2 px-3 border-b-2 transition ${
                    activeTab === 'benefits' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-100'
                  }`}
                >
                  Key Benefits
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 px-3 border-b-2 transition ${
                    activeTab === 'ingredients' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-100'
                  }`}
                >
                  Ingredients
                </button>
                <button
                  onClick={() => setActiveTab('nutrition')}
                  className={`pb-2 px-3 border-b-2 transition ${
                    activeTab === 'nutrition' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-100'
                  }`}
                >
                  Nutrition Facts
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-2 px-3 border-b-2 transition ${
                    activeTab === 'reviews' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-100'
                  }`}
                >
                  User Reviews ({reviews.length})
                </button>
              </div>

              {/* Tab Contents */}
              <div className="min-h-[140px] text-xs leading-relaxed font-sans">
                {activeTab === 'benefits' && (
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-stone-600 dark:text-stone-300">
                        <CheckCircle size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'ingredients' && (
                  <div className="space-y-3">
                    <p className="text-stone-500 dark:text-stone-400">
                      We disclose 100% of our active botanical components:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ing, idx) => (
                        <span key={idx} className="bg-stone-500/10 text-stone-400 px-2.5 py-1 rounded-lg font-mono">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'nutrition' && (
                  <div className="border border-stone-500/20 rounded-xl overflow-hidden max-w-md">
                    <div className="bg-stone-500/10 px-3 py-2 font-bold font-mono text-stone-800 dark:text-stone-200 border-b border-stone-500/20">
                      Standard Scientific Potency
                    </div>
                    <div className="divide-y divide-stone-500/10">
                      {Object.entries(product.nutritionFacts).map(([key, val]) => (
                        <div key={key} className="px-3 py-1.5 flex justify-between text-stone-600 dark:text-stone-300">
                          <span className="font-medium">{key}</span>
                          <span className="font-mono font-bold text-amber-500">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                    {/* Write Review Form */}
                    <form onSubmit={handleAddReview} className="bg-stone-500/5 p-3 rounded-xl border border-stone-500/10 space-y-2">
                      <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block font-mono">Add Verified Review</span>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Your Name"
                          required
                          value={newReviewName}
                          onChange={(e) => setNewReviewName(e.target.value)}
                          className="bg-white dark:bg-stone-900 border border-stone-500/10 rounded px-2 py-1 text-xs"
                        />
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="bg-white dark:bg-stone-900 border border-stone-500/10 rounded px-2 py-1 text-xs"
                        >
                          <option value="5">★★★★★ (5 Stars)</option>
                          <option value="4">★★★★☆ (4 Stars)</option>
                          <option value="3">★★★☆☆ (3 Stars)</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        placeholder="Write comments..."
                        required
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        className="w-full bg-white dark:bg-stone-900 border border-stone-500/10 rounded px-2 py-1 text-xs"
                      />
                      <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-stone-950 px-3 py-1 rounded font-bold text-[10px] transition uppercase">
                        Post Review
                      </button>
                    </form>

                    {/* Feed */}
                    <div className="space-y-2.5">
                      {reviews.map((r) => (
                        <div key={r.id} className="border-b border-stone-500/10 pb-2">
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span className="font-bold text-stone-800 dark:text-stone-200">{r.userName}</span>
                            <span className="text-stone-400">{r.date}</span>
                          </div>
                          <div className="flex text-amber-500 text-[10px] mb-1">
                            {Array.from({ length: r.rating }).map((_, i) => (
                              <Star key={i} size={10} className="fill-current" />
                            ))}
                          </div>
                          <p className="text-stone-500 dark:text-stone-400 text-[11px]">{r.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Directions usage block */}
            <div className="p-4 bg-stone-500/5 rounded-2xl border border-stone-500/10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-1 font-mono">Directions of Usage</span>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
                {product.directions}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer Add to Cart Drawer - 100% compliant sticky layout */}
        <div className="p-4 bg-stone-500/10 border-t border-stone-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 z-20">
          <div className="flex items-center space-x-3">
            <div className="text-xs text-stone-500 dark:text-stone-400 font-medium">
              Availability: <span className={`font-bold ${product.availability === 'in-stock' ? 'text-emerald-500' : 'text-[#D62828]'}`}>{product.availability.toUpperCase()}</span>
            </div>
            <div className="h-4 w-px bg-stone-500/20" />
            <div className="text-sm font-bold font-mono text-amber-500">
              Price: {formatPKR(product.price)}
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => onAddToWishlist(product)}
              className="flex-1 sm:flex-initial border border-stone-500/20 hover:border-amber-500 text-stone-400 hover:text-amber-500 p-2.5 rounded-xl transition"
              title="Add to Wishlist"
            >
              <Heart size={16} />
            </button>
            <button
              onClick={() => onAddToCompare(product)}
              className="flex-1 sm:flex-initial border border-stone-500/20 hover:border-amber-500 text-stone-400 hover:text-amber-500 p-2.5 rounded-xl transition"
              title="Compare with other"
            >
              <GitCompare size={16} />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="flex-2 sm:flex-initial text-stone-950 font-semibold px-6 py-2.5 rounded-xl text-xs transition transform active:scale-95 shadow-md flex items-center justify-center space-x-2"
              style={{ backgroundColor: accentColor }}
            >
              <ShoppingCart size={15} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
