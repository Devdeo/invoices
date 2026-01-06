
import { supabase } from '@/lib/supabaseClient';
import { getBusinessId } from '@/lib/helpers/getBusinessId';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    // 1. Securely get the business_id by validating the user's session and headers.
    const { business_id, error: sessionError } = await getBusinessId(req);
    if (sessionError) {
      return res.status(sessionError.status || 500).json({ message: sessionError.message });
    }

    // 2. Get the product details from the request body.
    const productDetails = req.body;
    
    // 3. IMPORTANT: Combine the SECURE business_id from the session/header with the product details from the body.
    // This ensures we are not trusting any business_id sent from the client in the body.
    const productDataToInsert = {
      ...productDetails,
      business_id: business_id 
    };

    // 4. Insert the complete, authorized data into the database.
    const { data, error } = await supabase
      .from('products')
      .insert(productDataToInsert)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    };
    
    res.status(201).json({ message: 'Product created successfully', product: data });
  } catch (error) {
    console.error('Error in /api/products/create:', error);
    res.status(500).json({ message: error.message || 'An unexpected error occurred.' });
  }
}
