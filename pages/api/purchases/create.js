
import { supabase } from '@/lib/supabaseClient';
import { getBusinessId } from '@/lib/helpers/getBusinessId';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    // 1. Get the validated business_id
    const { business_id, error: sessionError } = await getBusinessId(req);
    if (sessionError) {
      return res.status(sessionError.status || 500).json({ message: sessionError.message });
    }
    
    // 2. Prepare purchase data with the business_id
    const purchaseData = { ...req.body, business_id: business_id };

    // 3. Insert into the database
    const { data, error } = await supabase
      .from('purchases')
      .insert(purchaseData)
      .select()
      .single();

    if (error) throw error;
    
    res.status(201).json({ message: 'Purchase created successfully', purchase: data });
  } catch (error) {
    console.error('Error in /api/purchases/create:', error);
    res.status(500).json({ message: error.message });
  }
}
