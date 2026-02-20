
import { createClient } from '@supabase/supabase-js';

// These should be updated in a real environment
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://blkmpctbugafhxhpaonq.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsa21wY3RidWdhZmh4aHBhb25xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1OTk0NjcsImV4cCI6MjA4NzE3NTQ2N30.URUX0Q72P1zLo6XSvnm17FQxo115_MbzxCAxdj0iqmI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface Registration {
  name: string;
  email: string;
  password?: string;
  country: string;
  status?: string;
}

/**
 * Handle user registration with demand validation logic.
 * Note: If placeholders are still present, this functions in 'Demo Mode'.
 */
export async function registerUser(data: Registration) {
  const isPlaceholder = SUPABASE_URL.includes('YOUR_PROJECT_ID') || !SUPABASE_URL || SUPABASE_URL === '';
  
  if (isPlaceholder) {
    console.warn("Using Demo Mode: Supabase credentials are not configured.");
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulate "Email already exists" for test@example.com
    if (data.email === 'test@example.com') {
      return { data: { status: 'active' }, error: null, exists: true };
    }
    
    return { data: { status: 'pending' }, error: null, exists: false };
  }

  // Check if email exists
  const { data: existing, error: checkError } = await supabase
    .from('registrations')
    .select('status')
    .eq('email', data.email)
    .single();

  if (existing) {
    return { data: existing, error: null, exists: true };
  }

  if (checkError && checkError.code !== 'PGRST116') { // PGRST116 means not found
    return { data: null, error: checkError, exists: false };
  }

  // Insert new registration
  const { data: inserted, error: insertError } = await supabase
    .from('registrations')
    .insert([
      { 
        name: data.name, 
        email: data.email, 
        password: data.password,
        country: data.country,
        status: 'pending' 
      }
    ])
    .select()
    .single();

  return { data: inserted, error: insertError, exists: false };
}
