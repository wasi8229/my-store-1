import React, { useState, useEffect } from 'react';
import { 
  Apple, TrendingUp, ArrowUp, Sparkles, Scissors, ShieldCheck, HeartHandshake, 
  Activity, Smile, Container, MapPin, Mail, Phone, ArrowRight, Lock, CheckCircle, 
  Video, Award, BookOpen, Instagram, HelpCircle, Filter, Clock, ArrowUpRight, ChevronDown, Check, Star, X 
} from 'lucide-react';
import { Product, Category, Blog, FAQItem, AdminSettings, Review } from './types';
import { PRODUCTS, CATEGORIES, BLOGS, FAQS, INITIAL_ADMIN_SETTINGS, INITIAL_REVIEWS } from './data';
import { formatPKR } from './utils/currency';
import { supabase } from './lib/supabase';

// Import custom 3D and administrative modular components
import ThreeCanvas from './components/ThreeCanvas';
import GlobalBackground3D from './components/GlobalBackground3D';
import AdminPanel from './components/AdminPanel';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import AccountPages from './components/AccountPages';
import ToastContainer, { showToast } from './components/Toast';

export default function App() {
  // 1. Theme and Custom Administrative Settings
  const [settings, setSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem('verdant_admin_settings');
    return saved ? JSON.parse(saved) : INITIAL_ADMIN_SETTINGS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('verdant_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  // Fetch products from Supabase on mount. Falls back to static PRODUCTS /
  // localStorage (set above) if Supabase isn't configured yet or the fetch fails.
  useEffect(() => {
    let cancelled = false;

    async function loadProductsFromSupabase() {
      const { data, error } = await supabase.from('products').select('*');
      if (error || !data || data.length === 0 || cancelled) {
        if (error) console.warn('[Supabase] Falling back to local data:', error.message);
        return;
      }

      const mapped: Product[] = data.map((p: any) => ({
        id: p.id,
        name: p.name,
        scientificName: p.scientific_name,
        category: p.category,
        price: p.price,
        originalPrice: p.original_price ?? undefined,
        rating: p.rating,
        reviewCount: p.review_count,
        images: p.images ?? [],
        videoUrl: p.video_url ?? undefined,
        mfgVideoUrl: p.mfg_video_url ?? undefined,
        threeDImageUrl: p.three_d_image_url ?? undefined,
        benefits: p.benefits ?? [],
        ingredients: p.ingredients ?? [],
        directions: p.directions,
        nutritionFacts: p.nutrition_facts ?? {},
        isFlashSale: p.is_flash_sale ?? undefined,
        discountPercent: p.discount_percent ?? undefined,
        isBestSeller: p.is_best_seller ?? undefined,
        isTrending: p.is_trending ?? undefined,
        isNew: p.is_new ?? undefined,
        availability: p.availability,
        brand: p.brand,
      }));

      setProducts(mapped);
      localStorage.setItem('verdant_products', JSON.stringify(mapped));
    }

    loadProductsFromSupabase();
    return () => { cancelled = true; };
  }, []);

  const [darkMode, setDarkMode] = useState(false);

  // Section visibility states (Admin Controlled!)
  const [sectionStates, setSectionStates] = useState<Record<string, boolean>>({
    heroSection: true,
    categoriesBento: true,
    trendingGrid: true,
    whyChooseUs: true,
    liveLabManufacturing: true,
    testimonialSlider: true,
    faqAccordion: true,
    scienceBlogs: true,
    instagramFeed: true,
    newsletterSubscription: true
  });

  // 2. Shopping Session States
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [compareItems, setCompareItems] = useState<Product[]>([]);
  
  // UI states
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeFilterTab, setActiveFilterTab] = useState<'all' | 'featured' | 'bestsellers' | 'trending' | 'flash'>('all');
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  
  // Modal toggle states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Push Admin Panel changes to Supabase so they're live for everyone,
  // not just saved in this browser's localStorage.
  const handleUpdateSettings = async (newSettings: AdminSettings) => {
    setSettings(newSettings);
    const { error } = await supabase.from('admin_settings').update({
      site_name: newSettings.siteName,
      tagline: newSettings.tagline,
      mfg_video_url: newSettings.mfgVideoUrl,
      hero_video_url: newSettings.heroVideoUrl,
      banner_text: newSettings.bannerText,
      banner_discount: newSettings.bannerDiscount,
      theme_color_primary: newSettings.themeColorPrimary,
      theme_color_secondary: newSettings.themeColorSecondary,
      theme_color_accent: newSettings.themeColorAccent,
      enable_floating_leaves: newSettings.enableFloatingLeaves,
      enable_3d_rotation: newSettings.enable3DRotation,
      enable_interactive_lights: newSettings.enableInteractiveLights,
      enable_flash_sale: newSettings.enableFlashSale,
      contact_address: newSettings.contactAddress ?? null,
      contact_phone: newSettings.contactPhone ?? null,
      contact_email: newSettings.contactEmail ?? null,
      map_office_name: newSettings.mapOfficeName ?? null,
      map_coordinates: newSettings.mapCoordinates ?? null,
      map_status_text: newSettings.mapStatusText ?? null,
    }).eq('id', 1);
    if (error) showToast('Saved locally, but failed to sync to database: ' + error.message, 'error');
  };

  const handleUpdateProducts = async (newProducts: Product[]) => {
    setProducts(newProducts);
    const { error } = await supabase.from('products').upsert(
      newProducts.map((p) => ({
        id: p.id,
        name: p.name,
        scientific_name: p.scientificName,
        category: p.category,
        price: p.price,
        original_price: p.originalPrice ?? null,
        rating: p.rating,
        review_count: p.reviewCount,
        images: p.images,
        video_url: p.videoUrl ?? null,
        mfg_video_url: p.mfgVideoUrl ?? null,
        three_d_image_url: p.threeDImageUrl ?? null,
        benefits: p.benefits,
        ingredients: p.ingredients,
        directions: p.directions,
        nutrition_facts: p.nutritionFacts,
        is_flash_sale: p.isFlashSale ?? false,
        discount_percent: p.discountPercent ?? null,
        is_best_seller: p.isBestSeller ?? false,
        is_trending: p.isTrending ?? false,
        is_new: p.isNew ?? false,
        availability: p.availability,
        brand: p.brand,
      }))
    );
    if (error) showToast('Saved locally, but failed to sync to database: ' + error.message, 'error');
  };

  // Active FAQ index helper
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  // Sync settings and products to LocalStorage
  useEffect(() => {
    localStorage.setItem('verdant_admin_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('verdant_products', JSON.stringify(products));
  }, [products]);

  // Dynamic Styles mappings based on editable Admin Settings
  const primaryBg = { backgroundColor: settings.themeColorPrimary };
  const primaryText = { color: settings.themeColorPrimary };
  const primaryBorder = { borderColor: settings.themeColorPrimary };
  const secondaryBg = { backgroundColor: settings.themeColorSecondary };
  const accentBg = { backgroundColor: settings.themeColorAccent };
  const accentText = { color: settings.themeColorAccent };

  // Cart logic
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your Cart!`);
  };

  const handleUpdateCartQuantity = (id: string, q: number) => {
    setCartItems((prev) => prev.map((item) => item.product.id === id ? { ...item, quantity: q } : item));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist logic
  const handleAddToWishlist = (product: Product) => {
    if (wishlist.some((p) => p.id === product.id)) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from your Wishlist.`);
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast(`Saved "${product.name}" into your Wishlist!`);
    }
  };

  // Compare logic
  const handleAddToCompare = (product: Product) => {
    if (compareItems.some((p) => p.id === product.id)) {
      setCompareItems((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from Compare list.`);
    } else {
      if (compareItems.length >= 3) {
        showToast("You can compare up to 3 products side-by-side!");
        return;
      }
      setCompareItems((prev) => [...prev, product]);
      showToast(`Added "${product.name}" into Compare list!`);
    }
  };

  // Dynamic filter lists for storefront
  const getFilteredProducts = () => {
    let list = products;
    if (selectedCategory) {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (activeFilterTab === 'featured') {
      list = list.filter((p) => p.isNew);
    } else if (activeFilterTab === 'bestsellers') {
      list = list.filter((p) => p.isBestSeller);
    } else if (activeFilterTab === 'trending') {
      list = list.filter((p) => p.isTrending);
    } else if (activeFilterTab === 'flash') {
      list = list.filter((p) => p.isFlashSale);
    }
    return list;
  };

  // Dynamic Lucide icon mapper for categories bento
  const renderCategoryIcon = (iconName: string) => {
    const iconProps = { className: "shrink-0", size: 24, style: accentText };
    switch (iconName) {
      case 'Apple': return <Apple {...iconProps} />;
      case 'TrendingUp': return <TrendingUp {...iconProps} />;
      case 'ArrowUp': return <ArrowUp {...iconProps} />;
      case 'Sparkles': return <Sparkles {...iconProps} />;
      case 'Scissors': return <Scissors {...iconProps} />;
      case 'ShieldCheck': return <ShieldCheck {...iconProps} />;
      case 'HeartHandshake': return <HeartHandshake {...iconProps} />;
      case 'Activity': return <Activity {...iconProps} />;
      case 'Smile': return <Smile {...iconProps} />;
      default: return <Container {...iconProps} />;
    }
  };

  return (
    <div className={`relative min-h-screen flex flex-col transition-colors duration-300 ${
      darkMode ? 'bg-stone-950/92 text-stone-100' : 'bg-[#F9F6EE]/90 text-stone-900'
    }`}>

      {/* Toast notifications — replaces browser alert() popups app-wide */}
      <ToastContainer />

      {/* 0. Site-wide animated 3D background (drifting glass orbs + particles behind every section) */}
      <GlobalBackground3D
        primaryColor={settings.themeColorPrimary}
        secondaryColor={settings.themeColorSecondary}
        accentColor={settings.themeColorAccent}
        darkMode={darkMode}
      />

      {/* 1. Transparent Header & Sticky Navbar */}
      <Navbar
        siteName={settings.siteName}
        tagline={settings.tagline}
        primaryColor={settings.themeColorPrimary}
        secondaryColor={settings.themeColorSecondary}
        accentColor={settings.themeColorAccent}
        categories={CATEGORIES}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => { setIsAccountOpen(true); }}
        wishlistCount={wishlist.length}
        compareCount={compareItems.length}
        onOpenWishlist={() => { setIsWishlistOpen(true); setIsAccountOpen(true); }}
        onOpenCompare={() => setIsCompareOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onSelectCategory={setSelectedCategory}
        products={products}
        onQuickView={setSelectedQuickViewProduct}
      />

      {/* 2. FULL SCREEN HERO SECTION */}
      {sectionStates.heroSection && (
        <section className="relative w-full min-h-[92vh] flex items-center justify-center px-4 md:px-8 overflow-hidden py-12">
          {/* Blurred Interactive 3D WebGL Background Canvas */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-35 dark:opacity-25 blur-[100px] md:blur-[150px] scale-115">
            <ThreeCanvas
              primaryColor={settings.themeColorPrimary}
              secondaryColor={settings.themeColorSecondary}
              accentColor={settings.themeColorAccent}
              enableLeaves={settings.enableFloatingLeaves}
              enableRotation={settings.enable3DRotation}
              enableLights={settings.enableInteractiveLights}
            />
          </div>

          {/* Hero Content (Clean spacing, Apple level UI) */}
          <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Side: Typography & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 bg-red-600/10 text-[#D62828] border border-red-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
                <span>15% OFF SUMMER SALE LIVE</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D62828]" />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-sans leading-[1.1] tracking-tight">
                Premium herbal healthcare <br />
                <span className="italic font-serif" style={primaryText}>for your family</span>
              </h1>

              <p className="text-base md:text-lg text-stone-500 dark:text-stone-300 max-w-xl font-sans leading-relaxed">
                Experience world-class natural remedies engineered with high-potency medical grade research. 
                {settings.tagline}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button 
                  onClick={() => {
                    const el = document.getElementById('catalog-store');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 rounded-xl font-bold text-xs text-stone-950 shadow-xl transition-all transform active:scale-95 cursor-pointer flex items-center space-x-2 hover:opacity-90"
                  style={{ backgroundColor: settings.themeColorAccent }}
                >
                  <span>Shop Now</span>
                  <ArrowRight size={14} />
                </button>
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="px-8 py-3.5 rounded-xl font-bold text-xs bg-white/10 dark:bg-stone-900/30 text-stone-800 dark:text-stone-100 border border-stone-300 dark:border-stone-800 hover:border-amber-500 hover:text-amber-500 backdrop-blur-md transition-all transform active:scale-95"
                >
                  Explore All Products
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-stone-500/10 max-w-md text-xs">
                <div className="flex items-center space-x-1.5 text-stone-500 dark:text-stone-400">
                  <Award size={14} className="text-amber-500" />
                  <span className="font-medium">USDA Organic</span>
                </div>
                <div className="flex items-center space-x-1.5 text-stone-500 dark:text-stone-400">
                  <ShieldCheck size={14} className="text-amber-500" />
                  <span className="font-medium">GMP Approved</span>
                </div>
                <div className="flex items-center space-x-1.5 text-stone-500 dark:text-stone-400">
                  <Sparkles size={14} className="text-amber-500" />
                  <span className="font-medium">Lab Certified</span>
                </div>
              </div>
            </div>

            {/* Right Side: Floating Highlight Cards on interactive space */}
            <div className="lg:col-span-5 relative h-96 lg:h-[480px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none group overflow-hidden rounded-3xl border border-stone-500/10 dark:border-stone-800 bg-stone-500/5 backdrop-blur-[2px] shadow-2xl">
              {/* Interactive 3D WebGL Canvas confined inside this column for perfect responsiveness and no text-overlap */}
              <ThreeCanvas
                primaryColor={settings.themeColorPrimary}
                secondaryColor={settings.themeColorSecondary}
                accentColor={settings.themeColorAccent}
                enableLeaves={settings.enableFloatingLeaves}
                enableRotation={settings.enable3DRotation}
                enableLights={settings.enableInteractiveLights}
              />

              {/* Floating Glassmorphic cards illustrating premium benefits */}
              <div className="absolute top-10 left-4 md:left-10 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300 z-10 w-44">
                <span className="text-[9px] uppercase tracking-widest text-stone-400 font-mono block">Featured Remedy</span>
                <span className="font-bold block text-xs mt-1">Glow Skin Nectar</span>
                <span className="text-[10px] text-amber-500 block font-bold font-mono">{formatPKR(13622)} (-15%)</span>
              </div>

              {/* Interactive 3D drag badge */}
              <div className="absolute bottom-1/2 left-1/2 transform -translate-x-1/2 translate-y-12 bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-amber-600 dark:text-amber-500 px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-wider uppercase animate-bounce pointer-events-none z-10 flex items-center space-x-1 shadow-sm">
                <Sparkles size={10} className="animate-pulse" />
                <span>Drag Bottle to Spin</span>
              </div>

              <div className="absolute bottom-10 right-4 md:right-10 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300 z-10 w-48">
                <div className="flex items-center space-x-1 mb-1">
                  <CheckCircle size={12} className="text-emerald-500" />
                  <span className="text-[10px] font-bold text-emerald-500 uppercase font-mono">Verified Pure</span>
                </div>
                <span className="text-xs font-bold block">100% Cold Pressed</span>
                <p className="text-[9px] text-stone-400 leading-normal">Our laboratory processes preserves complete plant enzymes.</p>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* 3. 3D BENTO GRID CATEGORIES SECTION */}
      {sectionStates.categoriesBento && (
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Bento Explorer</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Browse Premium Categories</h2>
            <p className="text-xs text-stone-400 max-w-md mx-auto">Explore targeted nutritional and therapeutic remedies designed for full-family vital health.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  const el = document.getElementById('catalog-store');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`p-5 rounded-2xl border cursor-pointer text-center space-y-4 hover:scale-105 transition-all group ${
                  selectedCategory === cat.id 
                    ? 'border-amber-500 bg-amber-500/5' 
                    : darkMode ? 'bg-stone-900/30 border-stone-800' : 'bg-white border-stone-200'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-stone-500/10 mx-auto flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  {renderCategoryIcon(cat.iconName)}
                </div>
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider group-hover:text-amber-500 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] text-stone-400 font-mono">
                    {cat.count} Remedies
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. DYNAMIC PRODUCTS CATALOG SECTION */}
      {sectionStates.trendingGrid && (
        <section id="catalog-store" className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-8 border-t border-stone-500/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Premium Storefront</span>
              <h2 className="text-3xl font-extrabold tracking-tight">
                {selectedCategory ? `${CATEGORIES.find(c => c.id === selectedCategory)?.name} Remedies` : "Explore Vital Remedies"}
              </h2>
              {selectedCategory && (
                <button onClick={() => setSelectedCategory(null)} className="text-xs text-amber-500 hover:underline">
                  Show all categories
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex bg-stone-500/10 p-1 rounded-xl text-xs font-semibold overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveFilterTab('all')}
                className={`py-2 px-4 rounded-lg transition-all shrink-0 ${
                  activeFilterTab === 'all' ? 'bg-white dark:bg-stone-800 text-amber-500' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                All Items
              </button>
              <button
                onClick={() => setActiveFilterTab('featured')}
                className={`py-2 px-4 rounded-lg transition-all shrink-0 ${
                  activeFilterTab === 'featured' ? 'bg-white dark:bg-stone-800 text-amber-500' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                Featured
              </button>
              <button
                onClick={() => setActiveFilterTab('bestsellers')}
                className={`py-2 px-4 rounded-lg transition-all shrink-0 ${
                  activeFilterTab === 'bestsellers' ? 'bg-white dark:bg-stone-800 text-amber-500' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                Best Sellers
              </button>
              <button
                onClick={() => setActiveFilterTab('trending')}
                className={`py-2 px-4 rounded-lg transition-all shrink-0 ${
                  activeFilterTab === 'trending' ? 'bg-white dark:bg-stone-800 text-amber-500' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                Trending
              </button>
              <button
                onClick={() => setActiveFilterTab('flash')}
                className={`py-2 px-4 rounded-lg transition-all shrink-0 flex items-center space-x-1 ${
                  activeFilterTab === 'flash' ? 'bg-[#D62828] text-white' : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <span>Flash Sale (15% Off)</span>
              </button>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredProducts().map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                onAddToCompare={handleAddToCompare}
                onQuickView={setSelectedQuickViewProduct}
                darkMode={darkMode}
                primaryColor={settings.themeColorPrimary}
                accentColor={settings.themeColorAccent}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. SIDE-BY-SIDE MANUFACTURING PROCESS SECTION (Interactive video & story) */}
      {sectionStates.liveLabManufacturing && (
        <section className="py-16 bg-stone-500/5 border-y border-stone-500/10">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Pure cold distillation process video loop */}
            <div className="lg:col-span-5 bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 relative shadow-2xl h-80 lg:h-[400px]">
              <video
                src={settings.heroVideoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85"
              />
              <div className="absolute top-4 left-4 bg-red-600 text-white font-mono text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full flex items-center space-x-1 shadow-md">
                <Video size={10} className="animate-pulse" />
                <span>Scientific Potency Loop</span>
              </div>
            </div>

            {/* Right side: Detailed Story timeline & organic guidelines */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Our Laboratory Core</span>
              <h2 className="text-3xl font-extrabold tracking-tight">The Science of Clean Potency</h2>
              <p className="text-sm text-stone-500 dark:text-stone-300 leading-relaxed font-sans">
                At {settings.siteName}, we completely reject cheap synthetic fillers. Every botanical leaf is certified organic, ethically wild-harvested at peak enzymic load, and extracted using clean, solvent-free cold-pressing inside clinically approved laboratory environments.
              </p>

              {/* Timeline list */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 font-bold font-mono flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-stone-800 dark:text-stone-200">Ethic Wild Harvesting</h4>
                    <p className="text-stone-400">Plants are handpicked by traditional herbal growers in certified natural forests.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 font-bold font-mono flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-stone-800 dark:text-stone-200">Cold-Press Distillation</h4>
                    <p className="text-stone-400">Maintains complete vital organic enzyme structures without chemical processing.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 font-bold font-mono flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-stone-800 dark:text-stone-200">HPLC Lab Verification</h4>
                    <p className="text-stone-400">HPLC tested for certified heavy-metal and chemical residue absolute clearance.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* 6. TESTIMONIALS SLIDER SECTION */}
      {sectionStates.testimonialSlider && (
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-8">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Verified Outcomes</span>
            <h2 className="text-3xl font-extrabold tracking-tight">What Our Health Club Says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_REVIEWS.map((rev) => (
              <div 
                key={rev.id} 
                className={`p-6 rounded-2xl border transition ${
                  darkMode ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200'
                }`}
              >
                <div className="flex items-center space-x-1 text-amber-500 text-xs mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={12} className="fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 italic mb-4 leading-relaxed">
                  "{rev.comment}"
                </p>
                <div className="border-t border-stone-500/10 pt-3.5 flex items-center justify-between text-xs">
                  <span className="font-bold">{rev.userName}</span>
                  <span className="text-stone-400 font-mono">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. FAQ ACCORDION SECTION */}
      {sectionStates.faqAccordion && (
        <section className="py-16 px-4 md:px-8 max-w-4xl mx-auto w-full space-y-8 border-t border-stone-500/10">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Answering your doubts</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Frequently Asked Queries</h2>
          </div>

          <div className="space-y-2.5">
            {FAQS.map((faq) => {
              const isOpen = activeFaqId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen 
                      ? 'border-amber-500/50 bg-amber-500/5' 
                      : darkMode ? 'bg-stone-900/20 border-stone-800' : 'bg-white border-stone-200'
                  }`}
                >
                  <button
                    onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-stone-200 focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <span className="text-amber-500 font-mono font-bold">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-stone-500 dark:text-stone-400 leading-relaxed font-sans border-t border-stone-500/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. SCIENCE OF HEALING BLOGS */}
      {sectionStates.scienceBlogs && (
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-8 border-t border-stone-500/10">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Academic Library</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Science of Natural Healing</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOGS.map((blog) => (
              <div 
                key={blog.id} 
                className={`rounded-3xl overflow-hidden border flex flex-col justify-between ${
                  darkMode ? 'bg-stone-900/20 border-stone-800' : 'bg-white border-stone-200'
                }`}
              >
                <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                <div className="p-5 space-y-3 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] font-mono text-stone-400">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold font-sans uppercase text-stone-900 dark:text-stone-100 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="border-t border-stone-500/10 pt-3.5 flex items-center justify-between text-xs mt-4">
                    <span className="font-semibold text-amber-500">{blog.author}</span>
                    <button onClick={() => showToast(blog.content)} className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-amber-500 flex items-center space-x-1 transition">
                      <span>Read Essay</span>
                      <ArrowUpRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. INSTAGRAM LIFESTYLE FEED */}
      {sectionStates.instagramFeed && (
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-6 border-t border-stone-500/10">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-stone-400 font-bold font-mono">@VerdantAuraLifestyle</span>
            <div className="flex items-center space-x-1 text-xs font-semibold text-amber-500">
              <Instagram size={14} />
              <span>Follow Us</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {[
              "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=300"
            ].map((url, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden aspect-square border border-stone-500/10 group cursor-pointer">
                <img src={url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition duration-300" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Instagram size={18} className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. NEWSLETTER BOX */}
      {sectionStates.newsletterSubscription && (
        <section className="py-16 px-4 md:px-8 max-w-4xl mx-auto w-full">
          <div className="p-8 md:p-12 rounded-3xl bg-amber-500/5 border border-amber-500/10 text-center space-y-5">
            <span className="text-[10px] font-bold tracking-widest text-amber-500 uppercase font-mono">Join the Aura Circle</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Unlock 15% Welcome Discount</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto">
              Subscribe to unlock early VIP drops, seasonal clinical reports, and direct discount voucher codes.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); showToast("Welcome code dispatched securely to your email inbox!"); }} className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                required
                placeholder="Type your primary email Address"
                className="flex-1 bg-white dark:bg-stone-900 border border-stone-500/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
              />
              <button 
                type="submit" 
                className="text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase hover:opacity-95 transition"
                style={{ backgroundColor: settings.themeColorAccent }}
              >
                Join Now
              </button>
            </form>
          </div>
        </section>
      )}

      {/* 11. PREMIUM DEEP FOREST FOOTER */}
      <footer className="w-full bg-[#1b331b] text-white pt-16 pb-8 px-4 md:px-8 border-t border-emerald-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 text-left pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-lg font-bold tracking-tight text-white">{settings.siteName}</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              Engineered with pristine natural herbs and high-grade scientific cold-press standards. World-class luxury organic care for your home.
            </p>
            <div className="space-y-1 text-xs text-stone-400 font-sans">
              <div className="flex items-center space-x-2">
                <MapPin size={14} className="text-amber-400 font-bold shrink-0" />
                <span>{settings.contactAddress || "Sector C DHA Phase 5, Lahore, Pakistan"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-amber-400 font-bold shrink-0" />
                <span>{settings.contactPhone || "+92 321 4567890"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} className="text-amber-400 font-bold shrink-0" />
                <span>{settings.contactEmail || "support@verdantaura.com"}</span>
              </div>
            </div>
          </div>

          {/* Useful links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Store Policies</h4>
            <div className="flex flex-col space-y-1.5 text-xs text-stone-300">
              <a href="#" onClick={(e) => { e.preventDefault(); showToast("Policy summary: 14 Days no-questions-asked refund policy."); }} className="hover:text-white transition">Refund & Returns</a>
              <a href="#" onClick={(e) => { e.preventDefault(); showToast(`Policy summary: Free standard delivery above ${formatPKR(27800)} orders.`); }} className="hover:text-white transition">Shipping Info</a>
              <a href="#" onClick={(e) => { e.preventDefault(); showToast("Policy summary: 100% HIPAA and SSL secured transactional gateway."); }} className="hover:text-white transition">Privacy Policy</a>
              <a href="#" onClick={(e) => { e.preventDefault(); showToast("Policy summary: Standard consumer terms of service."); }} className="hover:text-white transition">Terms & Conditions</a>
            </div>
          </div>

          {/* Health categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Quick Links</h4>
            <div className="flex flex-col space-y-1.5 text-xs text-stone-300">
              {CATEGORIES.slice(0, 4).map((c) => (
                <button 
                  key={c.id} 
                  onClick={() => {
                    setSelectedCategory(c.id);
                    const el = document.getElementById('catalog-store');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left hover:text-white transition"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Embedded Map UI */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Physical Laboratory / Outlet Map</h4>
            <div className="w-full h-28 rounded-xl overflow-hidden bg-stone-900 border border-emerald-900 relative">
              {/* Custom mock map image representing secure location */}
              <img
                src="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=300&blur=4"
                alt="Map location"
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-black/60">
                <span className="text-[10px] text-amber-400 font-mono uppercase tracking-widest block font-bold">
                  {settings.mapOfficeName || "Verdant Head Office"}
                </span>
                <span className="text-[9px] text-stone-300 font-sans block mt-0.5">
                  {settings.mapCoordinates || "DHA Phase 5, Lahore"}
                </span>
                <span className="text-[8px] text-emerald-400 mt-1 block">
                  {settings.mapStatusText || "● Open for walk-ins (09:00 - 18:00)"}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© 2026 {settings.siteName} Health Industries. All Rights Reserved. Designed under premium clinical standards.</p>
          <div className="flex space-x-3">
            <span className="bg-white/5 px-2.5 py-1 rounded text-[10px] font-bold font-mono">VISA</span>
            <span className="bg-white/5 px-2.5 py-1 rounded text-[10px] font-bold font-mono">MASTERCARD</span>
            <span className="bg-white/5 px-2.5 py-1 rounded text-[10px] font-bold font-mono">PAYPAL</span>
            <span className="bg-white/5 px-2.5 py-1 rounded text-[10px] font-bold font-mono">COD APPROVED</span>
          </div>
        </div>
      </footer>

      {/* 12. ADMIN CONTROL CENTER DRAWER OVERLAY */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onResetSettings={() => {
          localStorage.removeItem('verdant_admin_settings');
          setSettings(INITIAL_ADMIN_SETTINGS);
          showToast("Admin properties restored successfully!");
        }}
        products={products}
        onUpdateProducts={handleUpdateProducts}
        sectionStates={sectionStates}
        onToggleSection={(key) => setSectionStates((prev) => ({ ...prev, [key]: !prev[key] }))}
      />

      {/* 13. SIDE-SLIDING CART DRAWER */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        darkMode={darkMode}
        primaryColor={settings.themeColorPrimary}
        accentColor={settings.themeColorAccent}
        products={products}
        onQuickView={setSelectedQuickViewProduct}
      />

      {/* 14. PRODUCT QUICK VIEW MODAL (WITH 360 INTERACTIVE VIEW & LIVE VIDEO) */}
      {selectedQuickViewProduct && (
        <ProductDetailModal
          product={selectedQuickViewProduct}
          onClose={() => setSelectedQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          onAddToCompare={handleAddToCompare}
          darkMode={darkMode}
          primaryColor={settings.themeColorPrimary}
          accentColor={settings.themeColorAccent}
          initialReviews={INITIAL_REVIEWS}
        />
      )}

      {/* 15. SECURE SECURE CHECKOUT FLOW */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
        darkMode={darkMode}
        primaryColor={settings.themeColorPrimary}
        accentColor={settings.themeColorAccent}
      />

      {/* 16. USER ACCOUNT PAGES WIZARD */}
      <AccountPages
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
        darkMode={darkMode}
        primaryColor={settings.themeColorPrimary}
        accentColor={settings.themeColorAccent}
        wishlist={wishlist}
        onRemoveFromWishlist={handleAddToWishlist}
        onQuickView={setSelectedQuickViewProduct}
        onAddToCart={handleAddToCart}
      />

      {/* 17. COMPARE POPUP OVERLAY */}
      {isCompareOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9999] flex items-center justify-center p-4">
          <div className={`w-full max-w-4xl rounded-3xl p-6 ${darkMode ? 'bg-stone-950 text-stone-100 border border-stone-800' : 'bg-[#FDFBF7] text-stone-900 border border-stone-200'} shadow-2xl space-y-4 relative`}>
            <button onClick={() => setIsCompareOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-100">
              <X size={20} />
            </button>
            <h3 className="text-sm font-bold uppercase tracking-widest text-amber-500 font-mono">Product Comparisons ({compareItems.length}/3)</h3>
            
            {compareItems.length === 0 ? (
              <p className="text-xs text-stone-400 py-8 text-center">Add up to 3 products to compare parameters side-by-side!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                {compareItems.map((p) => (
                  <div key={p.id} className="p-4 rounded-2xl border border-stone-500/10 bg-stone-500/5 space-y-2 text-left relative">
                    <button onClick={() => handleAddToCompare(p)} className="absolute top-2 right-2 text-stone-500 hover:text-[#D62828] text-xs">Remove</button>
                    <img src={p.images[0]} alt="" className="w-12 h-12 object-contain mx-auto rounded" referrerPolicy="no-referrer" />
                    <h4 className="font-bold text-center text-stone-200 mt-2">{p.name}</h4>
                    <div className="text-amber-500 text-center font-mono font-bold">{formatPKR(p.price)}</div>
                    <div className="border-t border-stone-500/10 pt-2 space-y-1">
                      <div><strong>Scientific:</strong> {p.scientificName}</div>
                      <div><strong>Category:</strong> {p.category}</div>
                      <div><strong>Rating:</strong> {p.rating} / 5</div>
                      <div><strong>Key Ingredients:</strong> {p.ingredients.slice(0, 3).join(', ')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
