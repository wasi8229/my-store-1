import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const anon = process.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anon) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in environment.');
  process.exit(1);
}

const supabase = createClient(url, anon);

async function check() {
  const { data, error } = await supabase.from('products').select('*');
  if (error) {
    console.error('Error fetching products:', error.message || error);
    process.exit(1);
  }
  console.log(`Products count: ${Array.isArray(data) ? data.length : 0}`);
  if (Array.isArray(data) && data.length > 0) {
    console.log('First product:', data[0].name || JSON.stringify(data[0]));
  }
}

check().catch((e) => {
  console.error('Unexpected error:', e.message || e);
  process.exit(1);
});
