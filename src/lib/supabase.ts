import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in your .env file. The app will fall back to static local data until this is configured.'
  );
}

// If configured, export the real Supabase client. Otherwise export a safe stub
// that provides a minimal `from(...).select(...)` chain returning a resolved
// value so callers can gracefully fall back to local data.
type MinimalResponse = { data: any | null; error: { message: string } | null };

const makeStubClient = () => {
  return {
    from: (_: string) => ({
      select: async (_cols?: string) => {
        return Promise.resolve({ data: null, error: { message: 'Supabase not configured' } } as MinimalResponse);
      }
    })
  } as any;
};

export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : makeStubClient();
