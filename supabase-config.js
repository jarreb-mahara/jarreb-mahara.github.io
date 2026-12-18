// Replace both values with this project's Supabase URL and publishable key.
// These are public client values; never put a secret/service_role key here.
window.JARREB_SUPABASE_URL = 'https://flgduhfqvtelyicdbkod.supabase.co';
window.JARREB_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_j_IN-Ouv82bpwn0JmKsKwA_cfWFtEEs';

window.getJarrebSupabase = function () {
  if (window.jarrebSupabase) return window.jarrebSupabase;
  const url = window.JARREB_SUPABASE_URL;
  const key = window.JARREB_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key || url.includes('YOUR_PROJECT_REF') || key.includes('YOUR_SUPABASE')) return null;
  if (!window.supabase?.createClient) return null;
  window.jarrebSupabase = window.supabase.createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  return window.jarrebSupabase;
};
