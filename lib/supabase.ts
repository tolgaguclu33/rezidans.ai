import { createClient } from '@supabase/supabase-js'

// .env.local dosyasındaki değişkenleri buraya çekiyoruz
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Supabase istemcisini oluşturuyoruz
export const supabase = createClient(supabaseUrl, supabaseKey)