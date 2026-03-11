import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://omlgaovgkjcnaumzwtkw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9tbGdhb3Zna2pjbmF1bXp3dGt3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4NDAyNjAsImV4cCI6MjA4NjQxNjI2MH0.EYo5oaHNYUR_62tqoD3T0jSX4DSAoSQlpxXjxF_-r94'; // anon key

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
