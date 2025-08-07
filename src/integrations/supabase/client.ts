import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://jaoualfteygycxorhcbc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imphb3VhbGZ0ZXlneWN4b3JoY2JjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM5NDcxMDIsImV4cCI6MjA2OTUyMzEwMn0.AvSYgVV76duiqCK1fXSNS0kLCGkLeWYS5OjBnMqVXbk";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});