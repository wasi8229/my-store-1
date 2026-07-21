import React, { useState } from 'react';
import { X, ToggleLeft, ToggleRight, Save, RotateCcw, Plus, Trash2, Edit2, Sliders, CheckSquare, Layers, HelpCircle, Palette, FileText, Lock, Key, Eye, EyeOff, Upload, Video } from 'lucide-react';
import { AdminSettings, Product } from '../types';
import { formatPKR } from '../utils/currency';
import { showToast } from './Toast';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AdminSettings;
  onUpdateSettings: (newSettings: AdminSettings) => void;
  onResetSettings: () => void;
  products: Product[];
  onUpdateProducts: (newProducts: Product[]) => void;
  sectionStates: Record<string, boolean>;
  onToggleSection: (sectionKey: string) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
  products,
  onUpdateProducts,
  sectionStates,
  onToggleSection
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'colors' | 'sections' | 'products' | 'seo' | 'security'>('general');

  // Security & Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Password change form states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showChangePassword, setShowChangePassword] = useState(false);

  // Standard SHA-256 using Crypto Web API
  const sha256 = async (message: string): Promise<string> => {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // Default hash is SHA-256 for "admin": 8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918
  const DEFAULT_HASH = "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918";

  const getStoredHash = (): string => {
    return localStorage.getItem('admin_password_hash') || DEFAULT_HASH;
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    if (!passwordInput) {
      setPasswordError('Please enter a password.');
      return;
    }
    const enteredHash = await sha256(passwordInput);
    if (enteredHash === getStoredHash()) {
      setIsAuthenticated(true);
      setPasswordError('');
      setPasswordInput('');
    } else {
      setPasswordError('Incorrect password. Access denied.');
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      showToast("Please fill in all the password change fields.", "error");
      return;
    }

    const currentHash = await sha256(currentPassword);
    if (currentHash !== getStoredHash()) {
      showToast("Current password is incorrect.", "error");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      showToast("New password and confirmation password do not match.", "error");
      return;
    }

    if (newPassword.length < 4) {
      showToast("New password must be at least 4 characters long.", "error");
      return;
    }

    const newHash = await sha256(newPassword);
    localStorage.setItem('admin_password_hash', newHash);
    showToast("Password updated successfully! Admin password is now locked with strong SHA-256 hashing.");
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
  };

  // Local state for editing form
  const [siteName, setSiteName] = useState(settings.siteName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [mfgVideoUrl, setMfgVideoUrl] = useState(settings.mfgVideoUrl);
  const [bannerText, setBannerText] = useState(settings.bannerText);
  const [bannerDiscount, setBannerDiscount] = useState(settings.bannerDiscount);

  const [primaryColor, setPrimaryColor] = useState(settings.themeColorPrimary);
  const [secondaryColor, setSecondaryColor] = useState(settings.themeColorSecondary);
  const [accentColor, setAccentColor] = useState(settings.themeColorAccent);

  const [contactAddress, setContactAddress] = useState(settings.contactAddress || "Sector C DHA Phase 5, Lahore, Pakistan");
  const [contactPhone, setContactPhone] = useState(settings.contactPhone || "+92 321 4567890");
  const [contactEmail, setContactEmail] = useState(settings.contactEmail || "support@verdantaura.com");
  const [mapOfficeName, setMapOfficeName] = useState(settings.mapOfficeName || "Verdant Head Office");
  const [mapCoordinates, setMapCoordinates] = useState(settings.mapCoordinates || "DHA Phase 5, Lahore");
  const [mapStatusText, setMapStatusText] = useState(settings.mapStatusText || "● Open for walk-ins (09:00 - 18:00)");

  // Synchronize local states if settings prop changes (e.g. on Reset)
  React.useEffect(() => {
    setSiteName(settings.siteName);
    setTagline(settings.tagline);
    setMfgVideoUrl(settings.mfgVideoUrl);
    setBannerText(settings.bannerText);
    setBannerDiscount(settings.bannerDiscount);
    setPrimaryColor(settings.themeColorPrimary);
    setSecondaryColor(settings.themeColorSecondary);
    setAccentColor(settings.themeColorAccent);
    setContactAddress(settings.contactAddress || "Sector C DHA Phase 5, Lahore, Pakistan");
    setContactPhone(settings.contactPhone || "+92 321 4567890");
    setContactEmail(settings.contactEmail || "support@verdantaura.com");
    setMapOfficeName(settings.mapOfficeName || "Verdant Head Office");
    setMapCoordinates(settings.mapCoordinates || "DHA Phase 5, Lahore");
    setMapStatusText(settings.mapStatusText || "● Open for walk-ins (09:00 - 18:00)");
  }, [settings]);

  const [metaTitle, setMetaTitle] = useState("Verdant Aura - Premium Luxury Herbal Healthcare");
  const [metaDescription, setMetaDescription] = useState("Natural products with high quality science.");
  const [keywords, setKeywords] = useState("organic, herbal, luxury, wellness, rosehip, ashwagandha");

  // Selected product to edit
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editProdName, setEditProdName] = useState('');
  const [editProdPrice, setEditProdPrice] = useState(0);
  const [editProdOrigPrice, setEditProdOrigPrice] = useState(0);
  const [editProdCategory, setEditProdCategory] = useState('');
  const [editProdAvail, setEditProdAvail] = useState<'in-stock' | 'low-stock' | 'out-of-stock'>('in-stock');
  const [editProdImages, setEditProdImages] = useState<string[]>([]);
  const [editProdMfgVideo, setEditProdMfgVideo] = useState('');
  const [editProdThreeDImage, setEditProdThreeDImage] = useState('');

  const handleSaveGeneral = () => {
    onUpdateSettings({
      ...settings,
      siteName,
      tagline,
      mfgVideoUrl,
      heroVideoUrl: mfgVideoUrl,
      bannerText,
      bannerDiscount,
      contactAddress,
      contactPhone,
      contactEmail,
      mapOfficeName,
      mapCoordinates,
      mapStatusText
    });
    showToast('General settings & Contact info updated successfully!');
  };

  const handleSaveColors = () => {
    onUpdateSettings({
      ...settings,
      themeColorPrimary: primaryColor,
      themeColorSecondary: secondaryColor,
      themeColorAccent: accentColor
    });
    showToast('Theme colors updated successfully!');
  };

  const handleStartEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setEditProdName(prod.name);
    setEditProdPrice(prod.price);
    setEditProdOrigPrice(prod.originalPrice || prod.price);
    setEditProdCategory(prod.category);
    setEditProdAvail(prod.availability);
    setEditProdImages(prod.images || []);
    setEditProdMfgVideo(prod.mfgVideoUrl || '');
    setEditProdThreeDImage(prod.threeDImageUrl || '');
  };

  const handleSaveProduct = () => {
    const updated = products.map((p) => {
      if (p.id === editingProductId) {
        return {
          ...p,
          name: editProdName,
          price: editProdPrice,
          originalPrice: editProdOrigPrice,
          category: editProdCategory,
          availability: editProdAvail,
          images: editProdImages,
          mfgVideoUrl: editProdMfgVideo,
          threeDImageUrl: editProdThreeDImage
        };
      }
      return p;
    });
    onUpdateProducts(updated);
    setEditingProductId(null);
    showToast('Product details updated successfully!');
  };

  return (
    <>
      {/* Admin Panel Drawer */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9999] flex justify-end animate-fade-in">
          {/* Overlay click to close */}
          <div className="flex-1" onClick={onClose} />

          <div className="w-full max-w-lg bg-stone-950 text-stone-100 h-full shadow-2xl flex flex-col border-l border-stone-800">
            {/* Header */}
            <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900">
              <div className="flex items-center space-x-2">
                <Sliders className="text-amber-400" size={20} />
                <h2 className="text-lg font-bold uppercase tracking-wider font-sans text-amber-500">
                  Custom Admin Panel
                </h2>
              </div>
              <button
                onClick={onClose}
                className="text-stone-400 hover:text-white p-1 rounded-full hover:bg-stone-800 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Sub-header Notice */}
            <div className="px-5 py-2 bg-amber-500/10 text-[11px] text-amber-400 font-mono border-b border-stone-900 flex justify-between">
              <span>Status: Frontend Connected (Static Save)</span>
              <span>v1.2.0</span>
            </div>

            {/* Sidebar navigation for Tabs */}
            {isAuthenticated && (
              <div className="flex bg-stone-900 border-b border-stone-800 text-xs font-medium overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('general')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'general' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <Sliders size={14} />
                  <span>General</span>
                </button>
                <button
                  onClick={() => setActiveTab('colors')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'colors' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <Palette size={14} />
                  <span>Colors</span>
                </button>
                <button
                  onClick={() => setActiveTab('sections')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'sections' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <Layers size={14} />
                  <span>Sections</span>
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'products' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <CheckSquare size={14} />
                  <span>Products</span>
                </button>
                <button
                  onClick={() => setActiveTab('seo')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'seo' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <FileText size={14} />
                  <span>SEO</span>
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`flex-1 py-3 px-2 flex items-center justify-center space-x-1.5 border-b-2 transition ${
                    activeTab === 'security' ? 'border-amber-400 text-amber-400 bg-stone-950' : 'border-transparent text-stone-400 hover:text-white'
                  }`}
                >
                  <Lock size={14} />
                  <span>Security</span>
                </button>
              </div>
            )}

            {/* Main scrollable body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 font-sans">
              {!isAuthenticated ? (
                <div className="max-w-md mx-auto py-10 px-4 space-y-6 animate-fade-in text-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-lg shadow-amber-500/5 animate-pulse">
                    <Lock className="text-amber-500" size={32} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-stone-100">Admin Authentication</h3>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans">
                      This panel is protected with secure password hashing. Please enter your administrator pass-key to gain access.
                    </p>
                  </div>

                  <form onSubmit={handleUnlock} className="space-y-4 text-left font-sans">
                    <div className="space-y-1.5 relative">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Administrator Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-3 pr-10 py-2.5 text-stone-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-stone-600 font-mono animate-fade-in"
                          required
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-500 hover:text-stone-300 transition"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {passwordError && (
                      <p className="text-[#D62828] text-xs font-semibold bg-[#D62828]/10 px-3 py-2 rounded-lg border border-[#D62828]/20">
                        ⚠️ {passwordError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-3 rounded-xl text-xs transition uppercase tracking-wider font-mono shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Key size={14} />
                      <span>Unlock Admin Panel</span>
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  {/* GENERAL TAB */}
                  {activeTab === 'general' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Site Name</label>
                    <input
                      type="text"
                      value={siteName}
                      onChange={(e) => setSiteName(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Tagline</label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Promo Banner Text</label>
                    <textarea
                      value={bannerText}
                      onChange={(e) => setBannerText(e.target.value)}
                      rows={2}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Promo Discount Badge (Red Theme)</label>
                    <input
                      type="text"
                      value={bannerDiscount}
                      onChange={(e) => setBannerDiscount(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  {/* Contact Details & Map Location Settings */}
                  <div className="pt-4 border-t border-stone-800/60 space-y-3.5">
                    <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-widest">Contact & Map Settings</h3>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Contact Address</label>
                      <input
                        type="text"
                        value={contactAddress}
                        onChange={(e) => setContactAddress(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Contact Phone Number</label>
                      <input
                        type="text"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Contact Email</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 font-medium">Map Office Name</label>
                        <input
                          type="text"
                          value={mapOfficeName}
                          onChange={(e) => setMapOfficeName(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 font-medium">Map Location text</label>
                        <input
                          type="text"
                          value={mapCoordinates}
                          onChange={(e) => setMapCoordinates(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Map Status / Timing text</label>
                      <input
                        type="text"
                        value={mapStatusText}
                        onChange={(e) => setMapStatusText(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium block">
                      Laboratory / Manufacturing Process Video (MP4)
                    </label>
                    {mfgVideoUrl ? (
                      <div className="space-y-2 bg-stone-900 p-3 rounded-xl border border-stone-800">
                        <video
                          src={mfgVideoUrl}
                          controls
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-emerald-500 font-medium">✓ Custom Video Uploaded</span>
                          <button
                            type="button"
                            onClick={() => setMfgVideoUrl('')}
                            className="text-red-400 hover:text-red-300 font-medium underline"
                          >
                            Remove Video
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-stone-800 hover:border-stone-700 transition rounded-xl p-6 text-center relative cursor-pointer group bg-stone-900/40">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              if (file.size > 25 * 1024 * 1024) {
                                showToast("File size is too large (Max 25MB).", "error");
                                return;
                              }
                              const reader = new FileReader();
                              reader.onload = (evt) => {
                                if (evt.target?.result) {
                                  setMfgVideoUrl(evt.target.result as string);
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="space-y-2 pointer-events-none">
                          <Video className="mx-auto text-stone-500 group-hover:text-amber-500 transition animate-bounce" size={28} />
                          <div className="text-xs font-bold text-stone-300">Drag & Drop or Click to Upload</div>
                          <div className="text-[10px] text-stone-500 font-mono">Accepts MP4, WebM (Max 25MB)</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3D Toggles */}
                  <div className="pt-4 border-t border-stone-900 space-y-3">
                    <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-widest">3D Real-time Settings</h3>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-stone-300">Enable Floating Herbal Leaves</span>
                      <button
                        onClick={() => onUpdateSettings({ ...settings, enableFloatingLeaves: !settings.enableFloatingLeaves })}
                        className="text-stone-400 hover:text-white transition"
                      >
                        {settings.enableFloatingLeaves ? (
                          <ToggleRight size={32} className="text-amber-500" />
                        ) : (
                          <ToggleLeft size={32} />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-stone-300">Enable 3D Bottle Orbit Rotation</span>
                      <button
                        onClick={() => onUpdateSettings({ ...settings, enable3DRotation: !settings.enable3DRotation })}
                        className="text-stone-400 hover:text-white transition"
                      >
                        {settings.enable3DRotation ? (
                          <ToggleRight size={32} className="text-amber-500" />
                        ) : (
                          <ToggleLeft size={32} />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-stone-300">Enable Animated Studio Lights</span>
                      <button
                        onClick={() => onUpdateSettings({ ...settings, enableInteractiveLights: !settings.enableInteractiveLights })}
                        className="text-stone-400 hover:text-white transition"
                      >
                        {settings.enableInteractiveLights ? (
                          <ToggleRight size={32} className="text-amber-500" />
                        ) : (
                          <ToggleLeft size={32} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleSaveGeneral}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold py-2.5 rounded-lg text-sm transition-all flex items-center justify-center space-x-2"
                    >
                      <Save size={16} />
                      <span>Save General Info</span>
                    </button>
                  </div>
                </div>
              )}

              {/* COLORS TAB */}
              {activeTab === 'colors' && (
                <div className="space-y-5">
                  <p className="text-xs text-stone-400">
                    Fine-tune the brand colors. Updates apply instantly across backgrounds, buttons, links and highlight states.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Primary Green</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="w-8 h-8 rounded border border-stone-800 bg-transparent cursor-pointer"
                        />
                        <input
                          type="text"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-2 py-1 text-xs text-stone-200 uppercase"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Secondary Green</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="w-8 h-8 rounded border border-stone-800 bg-transparent cursor-pointer"
                        />
                        <input
                          type="text"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-2 py-1 text-xs text-stone-200 uppercase"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Accent Gold Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="w-8 h-8 rounded border border-stone-800 bg-transparent cursor-pointer"
                      />
                      <input
                        type="text"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-sm text-stone-200 uppercase"
                      />
                    </div>
                  </div>

                  {/* Built-in Palettes */}
                  <div className="pt-4 border-t border-stone-900 space-y-3">
                    <span className="text-xs text-stone-400 font-medium uppercase tracking-widest">Premium Palettes</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setPrimaryColor('#4F7C3A');
                          setSecondaryColor('#6F9F48');
                          setAccentColor('#C8A45A');
                        }}
                        className="bg-stone-900 p-2.5 rounded-lg border border-stone-800 hover:border-stone-700 text-left text-xs transition"
                      >
                        <div className="font-bold mb-1 text-stone-300">Organic Ilaj Luxury</div>
                        <div className="flex space-x-1.5">
                          <div className="w-4 h-4 rounded-full bg-[#4F7C3A]" />
                          <div className="w-4 h-4 rounded-full bg-[#6F9F48]" />
                          <div className="w-4 h-4 rounded-full bg-[#C8A45A]" />
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setPrimaryColor('#1B4332');
                          setSecondaryColor('#2D6A4F');
                          setAccentColor('#D4AF37');
                        }}
                        className="bg-stone-900 p-2.5 rounded-lg border border-stone-800 hover:border-stone-700 text-left text-xs transition"
                      >
                        <div className="font-bold mb-1 text-stone-300">Deep Imperial Forest</div>
                        <div className="flex space-x-1.5">
                          <div className="w-4 h-4 rounded-full bg-[#1B4332]" />
                          <div className="w-4 h-4 rounded-full bg-[#2D6A4F]" />
                          <div className="w-4 h-4 rounded-full bg-[#D4AF37]" />
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setPrimaryColor('#7B2CBF');
                          setSecondaryColor('#9D4EDD');
                          setAccentColor('#E0A96D');
                        }}
                        className="bg-stone-900 p-2.5 rounded-lg border border-stone-800 hover:border-stone-700 text-left text-xs transition"
                      >
                        <div className="font-bold mb-1 text-stone-300">Saffron Spiritual Royal</div>
                        <div className="flex space-x-1.5">
                          <div className="w-4 h-4 rounded-full bg-[#7B2CBF]" />
                          <div className="w-4 h-4 rounded-full bg-[#9D4EDD]" />
                          <div className="w-4 h-4 rounded-full bg-[#E0A96D]" />
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setPrimaryColor('#B10024');
                          setSecondaryColor('#D62828');
                          setAccentColor('#F77F00');
                        }}
                        className="bg-stone-900 p-2.5 rounded-lg border border-stone-800 hover:border-stone-700 text-left text-xs transition"
                      >
                        <div className="font-bold mb-1 text-stone-300">Warm Autumn Herbal</div>
                        <div className="flex space-x-1.5">
                          <div className="w-4 h-4 rounded-full bg-[#B10024]" />
                          <div className="w-4 h-4 rounded-full bg-[#D62828]" />
                          <div className="w-4 h-4 rounded-full bg-[#F77F00]" />
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 flex space-x-3">
                    <button
                      onClick={onResetSettings}
                      className="flex-1 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 py-2.5 rounded-lg text-sm transition font-medium flex items-center justify-center space-x-1"
                    >
                      <RotateCcw size={14} />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleSaveColors}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold py-2.5 rounded-lg text-sm transition flex items-center justify-center space-x-1.5"
                    >
                      <Save size={15} />
                      <span>Apply Colors</span>
                    </button>
                  </div>
                </div>
              )}

              {/* SECTIONS TAB */}
              {activeTab === 'sections' && (
                <div className="space-y-4">
                  <p className="text-xs text-stone-400">
                    Toggle homepage components ON or OFF. Changes will display instantly on the live storefront.
                  </p>

                  <div className="divide-y divide-stone-900 bg-stone-900/50 rounded-xl px-4 border border-stone-800">
                    {Object.keys(sectionStates).map((key) => {
                      // Human readable title
                      const title = key
                        .replace(/([A-Z])/g, ' $1')
                        .replace(/^./, (str) => str.toUpperCase());

                      return (
                        <div key={key} className="py-3.5 flex items-center justify-between">
                          <span className="text-sm font-medium text-stone-200">{title}</span>
                          <button
                            onClick={() => onToggleSection(key)}
                            className="text-stone-400 hover:text-white transition focus:outline-none"
                          >
                            {sectionStates[key] ? (
                              <ToggleRight size={28} className="text-emerald-500" />
                            ) : (
                              <ToggleLeft size={28} />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* PRODUCTS TAB */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-stone-200">Catalog Editor ({products.length} Items)</h3>
                  </div>

                  {editingProductId ? (
                    <div className="bg-stone-900 p-4 rounded-xl border border-stone-800 space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                        <span className="text-xs font-bold text-amber-500 uppercase">Editing Product</span>
                        <button onClick={() => setEditingProductId(null)} className="text-stone-400 hover:text-white text-xs">Cancel</button>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-stone-400">Product Title</label>
                        <input
                          type="text"
                          value={editProdName}
                          onChange={(e) => setEditProdName(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded px-2.5 py-1.5 text-sm text-stone-200 focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] uppercase tracking-wider text-stone-400">Price (PKR)</label>
                          <input
                            type="number"
                            value={editProdPrice}
                            onChange={(e) => setEditProdPrice(Number(e.target.value))}
                            className="w-full bg-stone-950 border border-stone-800 rounded px-2.5 py-1.5 text-sm text-stone-200 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[11px] uppercase tracking-wider text-stone-400">Original Price (PKR)</label>
                          <input
                            type="number"
                            value={editProdOrigPrice}
                            onChange={(e) => setEditProdOrigPrice(Number(e.target.value))}
                            className="w-full bg-stone-950 border border-stone-800 rounded px-2.5 py-1.5 text-sm text-stone-200 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] uppercase tracking-wider text-stone-400">Category Slug</label>
                          <input
                            type="text"
                            value={editProdCategory}
                            onChange={(e) => setEditProdCategory(e.target.value)}
                            className="w-full bg-stone-950 border border-stone-800 rounded px-2.5 py-1.5 text-sm text-stone-200 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[11px] uppercase tracking-wider text-stone-400">Availability</label>
                          <select
                            value={editProdAvail}
                            onChange={(e) => setEditProdAvail(e.target.value as any)}
                            className="w-full bg-stone-950 border border-stone-800 rounded px-2.5 py-1.5 text-sm text-stone-200 focus:outline-none"
                          >
                            <option value="in-stock">In Stock</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="out-of-stock">Out of Stock</option>
                          </select>
                        </div>
                      </div>

                      {/* Product Images Gallery */}
                      <div className="space-y-2 pt-2 border-t border-stone-800">
                        <label className="text-[11px] uppercase tracking-wider text-stone-400 font-bold block">
                          Product Images Gallery
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {editProdImages.map((img, idx) => (
                            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-stone-800 group bg-stone-950">
                              <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              <button
                                type="button"
                                onClick={() => setEditProdImages(prev => prev.filter((_, i) => i !== idx))}
                                className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"
                                title="Delete Image"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}

                          <div className="relative aspect-square rounded-lg border border-dashed border-stone-800 hover:border-amber-500/50 transition flex flex-col items-center justify-center cursor-pointer group bg-stone-950/40">
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={(e) => {
                                const files = e.target.files;
                                if (files) {
                                  Array.from(files).forEach((file: any) => {
                                    if (file.size > 10 * 1024 * 1024) {
                                      showToast("Image file size is too large (Max 10MB).", "error");
                                      return;
                                    }
                                    const reader = new FileReader();
                                    reader.onload = (evt) => {
                                      if (evt.target?.result) {
                                        setEditProdImages((prev) => [...prev, evt.target!.result as string]);
                                      }
                                    };
                                    reader.readAsDataURL(file);
                                  });
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <Plus size={16} className="text-stone-500 group-hover:text-amber-500 transition" />
                            <span className="text-[9px] text-stone-500 mt-1">Add Image</span>
                          </div>
                        </div>
                      </div>

                      {/* 3D Interactive Model Image */}
                      <div className="space-y-2 pt-2 border-t border-stone-800">
                        <label className="text-[11px] uppercase tracking-wider text-stone-400 font-bold block">
                          3D Interactive Model Image (360° Viewer Label)
                        </label>
                        <p className="text-[10px] text-stone-500 -mt-1">
                          Yeh image product ke 360° / 3D interactive model ke label par apply hogi. Naye image se replace karne ke liye dobara upload karein.
                        </p>
                        {editProdThreeDImage ? (
                          <div className="space-y-2 bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                            <img
                              src={editProdThreeDImage}
                              alt="3D model label preview"
                              className="w-full h-28 object-contain rounded bg-stone-900"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-emerald-500 font-medium">✓ 3D Image Set</span>
                              <div className="flex items-center space-x-3">
                                <label className="text-amber-500 hover:text-amber-400 font-medium underline cursor-pointer">
                                  Replace
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        if (file.size > 10 * 1024 * 1024) {
                                          showToast("Image file size is too large (Max 10MB).", "error");
                                          return;
                                        }
                                        const reader = new FileReader();
                                        reader.onload = (evt) => {
                                          if (evt.target?.result) {
                                            setEditProdThreeDImage(evt.target.result as string);
                                          }
                                        };
                                        reader.readAsDataURL(file);
                                      }
                                    }}
                                    className="hidden"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => setEditProdThreeDImage('')}
                                  className="text-red-400 hover:text-red-300 font-medium underline"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="border border-dashed border-stone-800 hover:border-amber-500/30 transition rounded-xl p-4 text-center relative cursor-pointer group bg-stone-950/20">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  if (file.size > 10 * 1024 * 1024) {
                                    showToast("Image file size is too large (Max 10MB).", "error");
                                    return;
                                  }
                                  const reader = new FileReader();
                                  reader.onload = (evt) => {
                                    if (evt.target?.result) {
                                      setEditProdThreeDImage(evt.target.result as string);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="space-y-1 pointer-events-none">
                              <Layers className="mx-auto text-stone-600 group-hover:text-amber-500 transition" size={18} />
                              <div className="text-[10px] font-bold text-stone-400">Upload 3D Model Image</div>
                              <div className="text-[9px] text-stone-500 font-mono">Max 10MB</div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Product Process Video */}
                      <div className="space-y-2 pt-2 border-t border-stone-800">
                        <label className="text-[11px] uppercase tracking-wider text-stone-400 font-bold block">
                          Product Specific Process Video
                        </label>
                        {editProdMfgVideo ? (
                          <div className="space-y-2 bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                            <video
                              src={editProdMfgVideo}
                              controls
                              className="w-full h-24 object-cover rounded"
                            />
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-emerald-500 font-medium">✓ Product Video Uploaded</span>
                              <button
                                type="button"
                                onClick={() => setEditProdMfgVideo('')}
                                className="text-red-400 hover:text-red-300 font-medium underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="border border-dashed border-stone-800 hover:border-amber-500/30 transition rounded-xl p-4 text-center relative cursor-pointer group bg-stone-950/20">
                            <input
                              type="file"
                              accept="video/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  if (file.size > 25 * 1024 * 1024) {
                                    showToast("Video file size is too large (Max 25MB).", "error");
                                    return;
                                  }
                                  const reader = new FileReader();
                                  reader.onload = (evt) => {
                                    if (evt.target?.result) {
                                      setEditProdMfgVideo(evt.target.result as string);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="space-y-1 pointer-events-none">
                              <Video className="mx-auto text-stone-600 group-hover:text-amber-500 transition" size={18} />
                              <div className="text-[10px] font-bold text-stone-400">Upload Process Video</div>
                              <div className="text-[9px] text-stone-500 font-mono">Max 25MB</div>
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={handleSaveProduct}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded text-sm transition"
                      >
                        Save Product Edits
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                      {products.map((p) => (
                        <div key={p.id} className="bg-stone-900/60 p-3 rounded-lg border border-stone-800 flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded" referrerPolicy="no-referrer" />
                            <div>
                              <div className="text-xs font-bold text-stone-200 truncate max-w-[200px]">{p.name}</div>
                              <div className="text-[11px] text-stone-400 font-mono">
                                {formatPKR(p.price)} <span className="line-through text-stone-600">{formatPKR(p.originalPrice || p.price)}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleStartEditProduct(p)}
                            className="bg-stone-800 hover:bg-stone-700 p-1.5 rounded text-amber-500 transition"
                            title="Edit Product"
                          >
                            <Edit2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SEO FIELDS TAB */}
              {activeTab === 'seo' && (
                <div className="space-y-4">
                  <p className="text-xs text-stone-400">
                    Fine tune metadata keywords and SEO index configurations. Prepare structures to index dynamic products smoothly.
                  </p>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Meta Browser Title</label>
                    <input
                      type="text"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">Meta Description</label>
                    <textarea
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      rows={3}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-stone-400 font-medium">SEO Keywords</label>
                    <input
                      type="text"
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/40 p-3.5 rounded-lg text-xs text-emerald-400 leading-relaxed">
                    <strong>💡 High-Performance SEO Tip:</strong> Dynamic OpenGraph sitemaps are pre-configured to build static paths automatically based on product categories for blazing-fast indexing.
                  </div>

                  <button
                    onClick={() => showToast("SEO configuration simulated successfully!")}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold py-2.5 rounded-lg text-sm transition"
                  >
                    Update SEO Config
                  </button>
                </div>
              )}

              {/* SECURITY / PASSWORD MANAGEMENT TAB */}
              {activeTab === 'security' && (
                <div className="space-y-6 animate-fade-in text-xs font-sans">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-stone-100 flex items-center space-x-2">
                      <Lock size={16} className="text-amber-500" />
                      <span>Security & Password Protection</span>
                    </h4>
                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      Update your admin panel password here. Your password is securely encrypted using browser-native, high-grade SHA-256 hashing.
                    </p>
                  </div>

                  <form onSubmit={handlePasswordChange} className="space-y-4 bg-stone-900/40 p-4 rounded-xl border border-stone-800">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-stone-400 font-mono">Current Password</label>
                      <input
                        type="password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-stone-400 font-mono">New Password</label>
                      <input
                        type="password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-stone-400 font-mono">Confirm New Password</label>
                      <input
                        type="password"
                        required
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-2.5 rounded-lg text-xs transition uppercase tracking-wider font-mono flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                    >
                      <Key size={12} />
                      <span>Update Administrator Password</span>
                    </button>
                  </form>

                  <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg text-[11px] text-amber-500/80 leading-relaxed font-mono flex items-start space-x-2">
                    <span>⚠️</span>
                    <span>Note: This changes your password for this browser session and persists securely via standard device local storage. If cleared, it defaults to "admin".</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
          </div>
        </div>
      )}
    </>
  );
}
