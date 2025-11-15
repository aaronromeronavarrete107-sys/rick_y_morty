import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://plemgbxfgycqydfwvotc.supabase.co";
const supabasePublishableKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsZW1nYnhmZ3ljcXlkZnd2b3RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3OTU5MjUsImV4cCI6MjA3ODM3MTkyNX0.RSUQU-P7nAQ61fmYg4tkoYIV-5nS3OCMI2ONDHqxx8M";

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})