
import { supabase } from '@/lib/supabaseClient';
import { getBusinessId } from '@/lib/helpers/getBusinessId';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { business_id, error: sessionError } = await getBusinessId(req);
    if (sessionError) {
      return res.status(sessionError.status || 500).json({ message: sessionError.message });
    }

    const { limit } = req.query;

    let query = supabase
      .from('employees')
      .select('*')
      .eq('business_id', business_id)
      .order('created_at', { ascending: false });
    
    if (limit) {
        query = query.limit(Number(limit));
    }

    const { data, error } = await query;
     if (error) {
      // Specifically handle the "relation does not exist" error for graceful initialization
      if (error.code === '42P01') {
         return res.status(200).json({ employees: [] });
      }
      throw error;
    }


    res.status(200).json({ employees: data });
  } catch (error) {
    console.error(`Error in /api/employees/get:`, error);
    res.status(500).json({ message: error.message });
  }
}
