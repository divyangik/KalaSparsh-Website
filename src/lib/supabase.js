import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// false => site still works with the static products in src/data/products.js,
// but login / checkout / admin need Supabase (see README).
export const BACKEND_ON = Boolean(url && key);
export const supabase = BACKEND_ON ? createClient(url, key) : null;
