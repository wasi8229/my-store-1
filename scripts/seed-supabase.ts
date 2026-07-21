// One-time script: uploads your existing src/data.ts content into Supabase tables.
// Run it locally (NEVER in the browser) with:
//   npx tsx scripts/seed-supabase.ts
//
// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in a local .env file.
// The service_role key bypasses RLS so it can write — get it from
// Supabase Dashboard -> Settings -> API -> "service_role" (secret, keep private,
// never put it in VITE_ variables or ship it to the frontend).

import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS, CATEGORIES, BLOGS, FAQS, INITIAL_ADMIN_SETTINGS, INITIAL_REVIEWS } from '../src/data';

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in your .env file.');
  process.exit(1);
}

const supabase = createClient(url, serviceKey);

async function seed() {
  console.log('Seeding categories...');
  const { error: catErr } = await supabase.from('categories').upsert(
    CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      icon_name: c.iconName,
      count: c.count,
    }))
  );
  if (catErr) throw catErr;

  console.log('Seeding products...');
  const { error: prodErr } = await supabase.from('products').upsert(
    PRODUCTS.map((p) => ({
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
  if (prodErr) throw prodErr;

  console.log('Seeding blogs...');
  const { error: blogErr } = await supabase.from('blogs').upsert(
    BLOGS.map((b) => ({
      id: b.id,
      title: b.title,
      excerpt: b.excerpt,
      content: b.content,
      image: b.image,
      date: b.date,
      author: b.author,
      read_time: b.readTime,
    }))
  );
  if (blogErr) throw blogErr;

  console.log('Seeding FAQs...');
  const { error: faqErr } = await supabase.from('faq_items').upsert(
    FAQS.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.answer,
      category: f.category,
    }))
  );
  if (faqErr) throw faqErr;

  console.log('Seeding reviews...');
  const { error: revErr } = await supabase.from('reviews').upsert(
    INITIAL_REVIEWS.map((r) => ({
      id: r.id,
      product_id: null, // data.ts reviews aren't tied to a specific product id
      user_name: r.userName,
      rating: r.rating,
      date: r.date,
      comment: r.comment,
      verified: r.verified,
      helpful_count: r.helpfulCount,
    }))
  );
  if (revErr) throw revErr;

  console.log('Updating admin_settings...');
  const { error: settingsErr } = await supabase.from('admin_settings').upsert({
    id: 1,
    site_name: INITIAL_ADMIN_SETTINGS.siteName,
    tagline: INITIAL_ADMIN_SETTINGS.tagline,
    mfg_video_url: INITIAL_ADMIN_SETTINGS.mfgVideoUrl,
    hero_video_url: INITIAL_ADMIN_SETTINGS.heroVideoUrl,
    banner_text: INITIAL_ADMIN_SETTINGS.bannerText,
    banner_discount: INITIAL_ADMIN_SETTINGS.bannerDiscount,
    theme_color_primary: INITIAL_ADMIN_SETTINGS.themeColorPrimary,
    theme_color_secondary: INITIAL_ADMIN_SETTINGS.themeColorSecondary,
    theme_color_accent: INITIAL_ADMIN_SETTINGS.themeColorAccent,
    enable_floating_leaves: INITIAL_ADMIN_SETTINGS.enableFloatingLeaves,
    enable_3d_rotation: INITIAL_ADMIN_SETTINGS.enable3DRotation,
    enable_interactive_lights: INITIAL_ADMIN_SETTINGS.enableInteractiveLights,
    enable_flash_sale: INITIAL_ADMIN_SETTINGS.enableFlashSale,
    contact_address: INITIAL_ADMIN_SETTINGS.contactAddress ?? null,
    contact_phone: INITIAL_ADMIN_SETTINGS.contactPhone ?? null,
    contact_email: INITIAL_ADMIN_SETTINGS.contactEmail ?? null,
    map_office_name: INITIAL_ADMIN_SETTINGS.mapOfficeName ?? null,
    map_coordinates: INITIAL_ADMIN_SETTINGS.mapCoordinates ?? null,
    map_status_text: INITIAL_ADMIN_SETTINGS.mapStatusText ?? null,
  });
  if (settingsErr) throw settingsErr;

  console.log('✅ Done! All data uploaded to Supabase.');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
