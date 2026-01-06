
import { supabase } from '@/lib/supabaseClient';
import { getBusinessId } from '@/lib/helpers/getBusinessId';

export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { business_id, error: sessionError } = await getBusinessId(req);
    if (sessionError) {
      return res.status(sessionError.status || 500).json({ message: sessionError.message });
    }

    const { id: purchase_id } = req.query;

    if (!purchase_id) {
      return res.status(400).json({ message: 'Purchase ID is required.' });
    }

    const { error } = await supabase
      .from('purchases')
      .delete()
      .eq('id', purchase_id)
      .eq('business_id', business_id);

    if (error) throw error;

    res.status(200).json({ message: 'Purchase deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
