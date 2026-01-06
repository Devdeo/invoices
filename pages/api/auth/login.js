import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email, password } = req.body;

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    
    // In a real app, you would set a secure, httpOnly cookie here with the session info.
    // For this prototype, the client-side Supabase library will handle session storage.
    // We are just proxying the call.

    res.status(200).json({ user: data.user });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}
