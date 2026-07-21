import { Product, Category, Blog, FAQItem, AdminSettings, Review } from './types';

export const INITIAL_ADMIN_SETTINGS: AdminSettings = {
  siteName: "MY SRORE",
  tagline: "Natural products with scientific quality.",
  mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
  heroVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
  bannerText: "SUMMER HEALING: GET 15% OFF ALL HERBAL PRODUCTS!",
  bannerDiscount: "15% OFF",
  themeColorPrimary: "#4F7C3A",   // Emerald Green
  themeColorSecondary: "#6F9F48", // Soft Leaf Green
  themeColorAccent: "#C8A45A",    // Soft Gold
  enableFloatingLeaves: true,
  enable3DRotation: true,
  enableInteractiveLights: true,
  enableFlashSale: true,
  contactAddress: "Sector C DHA Phase 5, Lahore, Pakistan",
  contactPhone: "+92 321 4567890",
  contactEmail: "support@verdantaura.com",
  mapOfficeName: "Verdant Head Office",
  mapCoordinates: "DHA Phase 5, Lahore",
  mapStatusText: "● Open for walk-ins (09:00 - 18:00)"
};

export const CATEGORIES: Category[] = [
  { id: "healthy-foods", name: "Healthy Foods", iconName: "Apple", count: 18 },
  { id: "weight-gain", name: "Weight Gain", iconName: "TrendingUp", count: 12 },
  { id: "height-growth", name: "Height Growth", iconName: "ArrowUp", count: 8 },
  { id: "skin-care", name: "Skin Care", iconName: "Sparkles", count: 24 },
  { id: "hair-care", name: "Hair Care", iconName: "Scissors", count: 16 },
  { id: "immunity", name: "Immunity", iconName: "ShieldCheck", count: 22 },
  { id: "womens-health", name: "Women's Health", iconName: "HeartHandshake", count: 19 },
  { id: "mens-health", name: "Men's Health", iconName: "Activity", count: 17 },
  { id: "kids", name: "Kids Nutrition", iconName: "Smile", count: 11 },
  { id: "supplements", name: "Supplements", iconName: "Container", count: 30 }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Aura Glow Skin Nectar",
    scientificName: "Rosa Rubiginosa & Saffron Distillate",
    category: "skin-care",
    price: 13622,
    originalPrice: 18070,
    rating: 4.9,
    reviewCount: 148,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    benefits: [
      "Deeply hydrates and restores skin natural elasticity",
      "Reduces fine lines, dark spots and hyperpigmentation",
      "Infused with Pure Saffron & Organic Wild Rose Hip extracts",
      "100% cold-pressed organic oil with instant absorption"
    ],
    ingredients: ["Cold-Pressed Rosehip Seed Oil", "Saffron Essential Oil", "Vitamin E (Tocopherol)", "Jojoba Extract", "Neroli Distillate"],
    directions: "Apply 3-4 drops to cleansed face and neck every evening. Massage gently in upward circular motions until fully absorbed.",
    nutritionFacts: {
      "Rosehip Extract": "45%",
      "Saffron Distillate": "15%",
      "Vitamin E Complex": "5%",
      "Carrier Essential Oils": "35%"
    },
    isBestSeller: true,
    isFlashSale: true,
    discountPercent: 15,
    availability: "in-stock",
    brand: "Verdant Aura"
  },
  {
    id: "prod-2",
    name: "Vital Root Elixir for Hair",
    scientificName: "Rosmarinus Officinalis & Bhringraj",
    category: "hair-care",
    price: 10842,
    originalPrice: 13344,
    rating: 4.8,
    reviewCount: 92,
    images: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    benefits: [
      "Stimulates hair roots and prevents premature hair fall",
      "Soothes dry, itchy scalp while fighting dandruff",
      "Locks in moisture for dynamic, glossy and thick locks",
      "Enriched with ancient Bhringraj & Rosemary essential extract"
    ],
    ingredients: ["Bhringraj Extract", "Rosemary Oil", "Argan Base Oil", "Amla Distillate", "Peppermint Oil"],
    directions: "Warm a small amount in your palms, apply to scalp and length of hair. Leave on for at least 2 hours or overnight, then wash with a mild shampoo.",
    nutritionFacts: {
      "Active Rosemary Extract": "30%",
      "Bhringraj Oil Concentrate": "40%",
      "Amla & Hibiscus Complex": "20%",
      "Vitamin B5 & E": "10%"
    },
    isTrending: true,
    isFlashSale: true,
    discountPercent: 15,
    availability: "low-stock",
    brand: "MY SRORE"
  },
  {
    id: "prod-3",
    name: "ImmunoShield Gold Capsules",
    scientificName: "Curcuma Longa & Ashwagandha Blend",
    category: "immunity",
    price: 15290,
    originalPrice: 18070,
    rating: 4.9,
    reviewCount: 215,
    images: [
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    benefits: [
      "Reinforces white blood cell production for premium immunity",
      "High concentration of Curcuminoids for strong anti-inflammation",
      "Helps regulate stress levels using ancient Adaptogens",
      "Enhanced with black pepper extract for 2000% faster absorption"
    ],
    ingredients: ["Organic Turmeric (95% Curcuminoids)", "KSM-66 Ashwagandha Root Extract", "Ginger Root Powder", "BioPerine Black Pepper Extract"],
    directions: "Take 1-2 capsules daily with warm milk or as directed by your healthcare specialist.",
    nutritionFacts: {
      "Curcuminoids": "500mg",
      "KSM-66 Ashwagandha": "300mg",
      "Organic Ginger": "100mg",
      "BioPerine": "5mg"
    },
    isBestSeller: true,
    isNew: true,
    availability: "in-stock",
    brand: "MY SRORE"
  },
  {
    id: "prod-4",
    name: "ZenMind Matcha Healthy Superfood",
    scientificName: "Camellia Sinensis L-Theanine Powder",
    category: "healthy-foods",
    price: 8062,
    originalPrice: 9730,
    rating: 4.7,
    reviewCount: 64,
    images: [
      "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    benefits: [
      "Dynamic antioxidant punch with 137x more EGCG than regular green tea",
      "Promotes calm, sustained focus without caffeinated jitters",
      "Supports natural thermogenesis for metabolism enhancement",
      "Directly sourced from organic family farms in Uji, Kyoto"
    ],
    ingredients: ["100% Ceremonial Grade Organic Matcha Powder"],
    directions: "Sift 1/2 tsp of matcha into a bowl, pour 2 oz of hot water (175°F), and whisk vigorously in a 'W' motion until frothy.",
    nutritionFacts: {
      "L-Theanine": "120mg",
      "EGCG Antioxidants": "340mg",
      "Chlorophyll": "45mg",
      "Organic Fiber": "1g"
    },
    isNew: true,
    availability: "in-stock",
    brand: "Verdant Aura"
  },
  {
    id: "prod-5",
    name: "Mass-Active Herbal Weight Gain",
    scientificName: "Withania Somnifera & Alfalfa Mass Builder",
    category: "weight-gain",
    price: 16402,
    originalPrice: 20850,
    rating: 4.6,
    reviewCount: 112,
    images: [
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-pouring-essential-oil-into-a-bottle-41481-large.mp4",
    benefits: [
      "Naturally increases appetite and nutrient assimilation",
      "Builds clean, athletic muscle mass without synthetic hormone spikes",
      "High energy adaptogens that improve physical stamina and strength",
      "Formulated with natural Alfalfa, Shatavari, and premium Whey"
    ],
    ingredients: ["Alfalfa Extract", "Ashwagandha (Withania Somnifera)", "Shatavari Root", "Premium Organic Whey Concentrate", "Cardamom Natural Flavor"],
    directions: "Blend 2 scoops (approx 40g) into a glass of whole milk, soy milk, or banana shake. Take twice daily, preferably post-workout and before bed.",
    nutritionFacts: {
      "Proteins": "24g",
      "Calories": "340 kcal",
      "Bio-Adaptogens": "1500mg",
      "Vitamins & Minerals": "Daily Recommended Value"
    },
    isTrending: true,
    isFlashSale: true,
    discountPercent: 15,
    availability: "in-stock",
    brand: "Verdant Aura"
  },
  {
    id: "prod-6",
    name: "AeroHeight Active Formula",
    scientificName: "Phyto-Phosphate & Bamboo Silica Growth Complex",
    category: "height-growth",
    price: 19182,
    originalPrice: 23630,
    rating: 4.8,
    reviewCount: 88,
    images: [
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=600"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    mfgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-distilling-herbal-liquids-in-laboratory-41484-large.mp4",
    benefits: [
      "Provides organic silica & minerals to optimize bone density",
      "Encourages natural growth plates activation in teens and adults",
      "Strengthens spinal cartilage structure for upright, confident posture",
      "100% safe, non-hormonal, clinical-tested osteo-phyto formula"
    ],
    ingredients: ["Bamboo Extract (70% Organic Silica)", "Calcium Phyto-Phosphate", "Vitamin D3 (Cholecalciferol)", "L-Arginine Essential Amino", "Gotu Kola Extract"],
    directions: "Take 1 tablet twice daily with lunch and dinner. For optimal outcome, combine with light stretching exercises.",
    nutritionFacts: {
      "Organic Bamboo Silica": "400mg",
      "Phyto-Calcium": "500mg",
      "Vitamin D3": "1000 IU",
      "L-Arginine Complex": "250mg"
    },
    isNew: true,
    isFlashSale: true,
    discountPercent: 15,
    availability: "in-stock",
    brand: "Verdant Aura"
  }
];

export const BLOGS: Blog[] = [
  {
    id: "blog-1",
    title: "The Golden Roots of Ancient Wellness: Curcumin and Ashwagandha",
    excerpt: "Discover how combining these two powerful adaptogenic roots can dramatically boost immune response and reduce systemic inflammation.",
    content: "For over five thousand years, traditional systems of medicine have championed the combination of Turmeric (Curcumin) and Ashwagandha to support vitality and ward off disease. In this deep dive, we look at the modern clinical science proving their synergy. Studies show that when taken together, they regulate cortisol levels, ease nervous strain, and reinforce white blood cell production, creating an impenetrable biological shield against stress and environmental pathogens.",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=600",
    date: "July 12, 2026",
    author: "Dr. Elena Vance, Ph.D. Phytotherapy",
    readTime: "5 min read"
  },
  {
    id: "blog-2",
    title: "10 Reasons Organic Cold-Pressed Oils Outperform Synthetic Cosmetics",
    excerpt: "Your skin knows the difference. Learn how cold-pressed seed distillates interact naturally with the skin lipid layer for superior glow.",
    content: "When chemical laboratories manufacture beauty serums, they often rely on petroleum-derived mineral oils and silicones. While these may offer a fleeting surface shine, they congest pores and disrupt the skin's protective lipid barrier. True luxury skincare lies in organic cold-pressing. Active botanical molecules such as Saffron extract, Rosehip seed, and natural Jojoba carry complex lipid profiles that your skin instantly recognizes and absorbs, delivering genuine, long-term nutrition without clogging pores.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
    date: "June 28, 2026",
    author: "Amara Gold, Luxury Wellness Creator",
    readTime: "4 min read"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Are your ingredients 100% certified organic and GMO-free?",
    answer: "Absolutely. Every herb is ethically sourced from certified organic farms, hand-harvested at the peak of active potency, and fully tested for heavy metals and pesticide residue to ensure pure, medical-grade scientific quality.",
    category: "Product Quality"
  },
  {
    id: "faq-2",
    question: "How long does it take to see results from the AeroHeight formula?",
    answer: "Since bone and cartilage mineralization takes time, we recommend continuous usage for at least 3 to 6 months. Best results are achieved when combined with a nutrient-rich diet, deep sleep, and stretching.",
    category: "Product Usage"
  },
  {
    id: "faq-3",
    question: "Can I take Mass-Active if I have a sensitive stomach?",
    answer: "Yes, our Mass-Active Weight Gain contains organic whey combined with herbal adaptogens like Cardamom and Shatavari which naturally soothe digestive pathways, ensuring comfortable assimilation without gas or bloating.",
    category: "Health & Care"
  },
  {
    id: "faq-4",
    question: "How does the estimated shipping delivery work?",
    answer: "We offer express shipping. Orders are dispatched within 24 hours of confirmation. Standard delivery takes 3-5 business days, and express delivery is 1-2 business days, fully tracked.",
    category: "Shipping & Returns"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    userName: "Miriam K. (Verified Buyer)",
    rating: 5,
    date: "2026-07-02",
    comment: "The Aura Glow Nectar is magic! Within 10 days, my dark spots have faded significantly and my skin feels exceptionally plump and luminous. Absolute luxury packaging too!",
    verified: true,
    helpfulCount: 24
  },
  {
    id: "rev-2",
    userName: "Zayd S. (Verified Buyer)",
    rating: 5,
    date: "2026-06-18",
    comment: "Using the Vital Root Hair Elixir has completely cured my dry scalp and stopped hair shedding. Smells beautifully natural of rosemary and ancient herbs. 10/10 recommended.",
    verified: true,
    helpfulCount: 15
  },
  {
    id: "rev-3",
    userName: "Sophia R. (Verified Buyer)",
    rating: 4,
    date: "2026-05-29",
    comment: "The Mass-Active powder digests easily and tastes great with banana shakes. Gained 3kg of solid weight in a month without any side effects. Will purchase again.",
    verified: true,
    helpfulCount: 8
  }
];
