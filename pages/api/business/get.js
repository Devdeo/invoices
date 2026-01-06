
import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: { message: 'Not authenticated: No token provided' } });
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser(token);

    if (userError || !user) {
        return res.status(401).json({ error: { message: userError?.message || 'Not authenticated: Invalid token' } });
    }

    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('owner_id', user.id);

    if (error) {
      // This could happen if the table doesn't exist or there's an RLS policy issue
      // We specifically check for the "relation does not exist" error code for first-time setup
      if (error.code === '42P01') {
         return res.status(200).json({ businesses: [] });
      }
      // For any other database error, we throw it to be caught by the catch block
      throw error;
    }
    
    res.status(200).json({ businesses: data });

  } catch (error) {
    // Log the error for debugging purposes on the server
    console.error('Error in /api/business/get:', error);
    res.status(500).json({ error: { message: error.message } });
  }
}
