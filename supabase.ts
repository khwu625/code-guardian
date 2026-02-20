
import { createClient } from '@supabase/supabase-js';

// These should be updated in a real environment
const SUPABASE_URL = 'https://blkmpctbugafhxhpaonq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsa21wY3RidWdhZmh4aHBhb25xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1OTk0NjcsImV4cCI6MjA4NzE3NTQ2N30.URUX0Q72P1zLo6XSvnm17FQxo115_MbzxCAxdj0iqmI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface Registration {
  name: string;
  email: string;
  country: string;
  password: string;
  status?: string;
}

/**
 * Handle user registration with demand validation logic.
 * Note: If placeholders are still present, this functions in 'Demo Mode'.
 */
export async function registerUser(data: Registration) {
  const isPlaceholder = SUPABASE_URL.includes('YOUR_PROJECT_ID');
  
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

  // Sign up via Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        name: data.name,
        country: data.country,
      },
    },
  });

  if (authError) {
    if (authError.message.toLowerCase().includes('already registered')) {
      return { data: null, error: null, exists: true };
    }
    return { data: null, error: authError, exists: false };
  }

  // Also store in registrations table
  const { data: inserted, error: insertError } = await supabase
    .from('registrations')
    .insert([
      { 
        name: data.name, 
        email: data.email, 
        country: data.country,
        status: 'pending' 
      }
    ])
    .select()
    .single();

  return { data: inserted ?? authData, error: insertError, exists: false };
}

export async function checkEmailExists(email: string): Promise<boolean> {
  const { data } = await supabase
    .from('registrations')
    .select('email')
    .eq('email', email)
    .single();
  return !!data;
}

export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}
