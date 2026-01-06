
import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  
  const { email, password } = req.body;

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        // This option sends a confirmation email
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/login`,
      }
    });

    if (error) throw error;
    if (!data.user) throw new Error("User registration failed.");


    res.status(201).json({ 
        message: 'Signup successful! Please check your email to verify your account.', 
        user: data.user,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
