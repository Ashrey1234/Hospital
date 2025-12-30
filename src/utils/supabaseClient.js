import { createClient } from '@supabase/supabase-js';

// Hardcoded credentials (bypass .env issues)
const supabaseUrl = 'https://rkfhbepjdktpxrwpqwsu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJrZmhiZXBqZGt0cHhyd3Bxd3N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzU4MjU5NjcsImV4cCI6MjA1MTQwMTk2N30.dNHfVOL7BnE5N21aq-wj6-FZJSMz7-5eBZiQ_2KcbYE';

console.log('🔑 Supabase URL:', supabaseUrl);
console.log('🔑 Key length:', supabaseAnonKey.length);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false
  }
});
