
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
    
    // 2. Prepare expense data with the business_id
    const expenseData = { ...req.body, business_id: business_id };

    // 3. Insert into the database
    const { data, error } = await supabase
      .from('expenses')
      .insert(expenseData)
      .select()
      .single();

    if (error) throw error;
    
    res.status(201).json({ message: 'Expense created successfully', expense: data });
  } catch (error) {
    console.error('Error in /api/expenses/create:', error);
    res.status(500).json({ message: error.message });
  }
}
