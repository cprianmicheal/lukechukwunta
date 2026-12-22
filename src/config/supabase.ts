// Global Supabase configuration for all visitors on every device.
// Recommended: set these environment variables in your .env file (locally)
// or in your hosting dashboard (e.g., Vercel Environment Variables):
//
//   VITE_SUPABASE_URL=https://your-project-id.supabase.co
//   VITE_SUPABASE_ANON_KEY=your-supabase-anon-public-key
//
// Note: Only use your public "anon" key in frontend code. Never paste the "service_role" key here.

export function normalizeSupabaseUrl(raw: string): string {
  return raw
    .trim()
    .replace(/^http:\/\//i, 'https://')
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

export const GLOBAL_SUPABASE_CONFIG = {
  url: normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL || ''),
  anonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()
};
