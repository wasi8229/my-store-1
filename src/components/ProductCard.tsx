import React, { useState } from 'react';
import { Heart, GitCompare, Eye, ShoppingCart, Sparkles, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/currency';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  onAddToCompare: (p: Product) => void;
  onQuickView: (p: Product) => void;
  darkMode: boolean;
  primaryColor: string;
  accentColor: string;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  onAddToCompare,
  onQuickView,
  darkMode,
  primaryColor,
  accentColor
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 3D card tilt calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    // Normalize coordinates (-1 to 1) and scale down tilt degree
    setMousePos({
      x: (x / (box.width / 2)) * 10,
      y: (y / (box.height / 2)) * -10
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        transform: `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
        transition: isHovered ? 'none' : 'transform 0.5s ease-out'
      }}
      className={`relative rounded-2xl p-4 flex flex-col justify-between border cursor-pointer select-none transition-shadow group ${
        darkMode 
          ? 'bg-stone-900/40 border-stone-800/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.6)]' 
          : 'bg-white/80 border-stone-200/80 hover:shadow-[0_12px_32px_rgba(79,124,58,0.15)]'
      } backdrop-blur-md`}
    >
      {/* Gloss reflection overlay effect */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-0">
        <div 
          style={{
            transform: `translate(${mousePos.x * 4}px, ${mousePos.y * -4}px)`,
            opacity: isHovered ? 0.15 : 0
          }}
          className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 transition-opacity duration-500" 
        />
      </div>

      {/* Badges container */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
        {/* SALE BADGE IN BRIGHT RED (as specifically instructed!) */}
        {product.isFlashSale && (
          <span className="bg-[#D62828] text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-widest shadow-md">
            -{product.discountPercent || 15}% OFF
          </span>
        )}
        {!product.isFlashSale && product.isBestSeller && (
          <span className="bg-amber-500 text-stone-950 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-widest">
            Best Seller
          </span>
        )}
        {product.isNew && (
          <span className="bg-emerald-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-widest">
            New
          </span>
        )}

        {/* 360 viewer hint icon */}
        <div 
          className="bg-white/80 dark:bg-stone-800/80 p-1.5 rounded-full shadow-xs border border-stone-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          title="360° 3D Interactive Model Available"
        >
          <Sparkles size={11} className="text-amber-500 animate-spin-slow" />
        </div>
      </div>

      {/* Main product image container */}
      <div className="relative w-full h-44 rounded-xl overflow-hidden flex items-center justify-center bg-stone-100/10 mb-3 group-hover:scale-105 transition-transform duration-300">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain rounded-lg"
        />

        {/* Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center space-x-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={(e) => { e.stopPropagation(); onAddToWishlist(product); }}
            title="Add to Wishlist"
            className="p-2 bg-white text-stone-800 rounded-full hover:bg-amber-500 hover:text-stone-950 transition transform hover:scale-110 shadow-lg"
          >
            <Heart size={15} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCompare(product); }}
            title="Compare Product"
            className="p-2 bg-white text-stone-800 rounded-full hover:bg-amber-500 hover:text-stone-950 transition transform hover:scale-110 shadow-lg"
          >
            <GitCompare size={15} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            title="360° Studio Quick View"
            className="p-2 bg-white text-stone-800 rounded-full hover:bg-amber-500 hover:text-stone-950 transition transform hover:scale-110 shadow-lg"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      {/* Description Content */}
      <div className="flex-1 space-y-1 relative z-10">
        <span className="text-[10px] uppercase tracking-widest text-stone-400 font-mono block">
          {product.brand}
        </span>
        <h3 className="text-sm font-bold font-sans text-stone-900 dark:text-stone-100 line-clamp-1 group-hover:text-amber-500 transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-[11px] font-serif italic text-stone-500 dark:text-stone-400 line-clamp-1">
          {product.scientificName}
        </p>

        {/* Rating stars */}
        <div className="flex items-center space-x-1 pt-1">
          <Star size={11} className="fill-amber-400 text-amber-400" />
          <span className="text-[11px] font-bold text-stone-700 dark:text-stone-300">
            {product.rating}
          </span>
          <span className="text-[10px] text-stone-400">
            ({product.reviewCount})
          </span>
        </div>

        {/* Animated Pricing & Call-to-action button */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span 
                className="text-base font-bold font-mono"
                style={{ color: accentColor }}
              >
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[11px] line-through text-stone-400 font-mono">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[9px] text-[#D62828] font-bold tracking-tight uppercase">
              You Save: {formatPKR((product.originalPrice || product.price) - product.price)}
            </span>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="p-2 rounded-xl text-white transition hover:scale-105"
            style={{ backgroundColor: primaryColor }}
            title="Add direct to Cart"
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
