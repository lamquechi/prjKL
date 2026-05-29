/* ═══════════════════════════════════════════════════════════
   WATER & MEMORY · CONFIG
   ───────────────────────────────────────────────────────────
   Paste your Supabase credentials below to enable the backend.
   Find them at: Supabase Dashboard → Settings → API

   - Project URL  → supabaseUrl
   - anon public  → supabaseAnonKey  (safe to expose; RLS protects data)

   Leave the placeholders as-is to run in offline (localStorage-only) mode.
   ═══════════════════════════════════════════════════════════ */

window.WM_CONFIG = {
  supabaseUrl:     'YOUR_SUPABASE_URL_HERE',       // e.g. https://abcdefgh.supabase.co
  supabaseAnonKey: 'YOUR_SUPABASE_ANON_KEY_HERE'   // long string starting with "eyJ..."
};
