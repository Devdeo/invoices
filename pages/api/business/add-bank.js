import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Not authenticated: No token provided' });
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser(token);

    if (userError || !user) {
        return res.status(401).json({ message: userError?.message || 'Not authenticated: Invalid token' });
    }

    const { businessId, ...bankData } = req.body;

    if (!businessId) {
        return res.status(400).json({ message: 'Business ID is required' });
    }

    const { data, error } = await supabase
      .from('businesses')
      .update({ bank_details: bankData })
      .eq('id', businessId)
      .eq('owner_id', user.id); // Ensure user owns the business

    if (error) throw error;
    
    res.status(200).json({ message: 'Bank details added successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
