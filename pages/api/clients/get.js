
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

    const { id: client_id, limit } = req.query;

    let query = supabase
      .from('clients')
      .select('*')
      .eq('business_id', business_id)
      .order('created_at', { ascending: false });

    if (client_id) {
      query = query.eq('id', client_id).single();
    }
    
    if (limit) {
        query = query.limit(Number(limit));
    }

    const { data, error } = await query;
    if (error) {
       // Specifically handle the "relation does not exist" error for graceful initialization
      if (error.code === '42P01') {
         const responseKey = client_id ? 'client' : 'clients';
         const responseData = client_id ? null : [];
         return res.status(200).json({ [responseKey]: responseData });
      }
      throw error;
    }

    const responseKey = client_id ? 'client' : 'clients';
    res.status(200).json({ [responseKey]: data });
  } catch (error) {
    console.error(`Error in /api/clients/get:`, error);
    res.status(500).json({ message: error.message });
  }
}
