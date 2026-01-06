
import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    // 1. Get the user's token from the Authorization header
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Not authenticated: No token provided' });
    }

    // 2. Verify the token and get the user
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    if (userError || !user) {
        return res.status(401).json({ message: userError?.message || 'Not authenticated: Invalid token' });
    }

    // 3. Get business data from request body
    const businessDataFromRequest = req.body;

    // 4. IMPORTANT: Combine the secure owner_id from the session with the business data from the body.
    // This ensures we are not trusting any owner_id sent from the client and are fulfilling the RLS policy.
    const dataToInsert = {
      ...businessDataFromRequest,
      owner_id: user.id 
    };

    // 5. Insert the complete, authorized data into the 'businesses' table
    const { data, error } = await supabase
      .from('businesses')
      .insert(dataToInsert)
      .select()
      .single(); // Use single to get one object back

    if (error) throw error;
    
    res.status(201).json({ message: 'Business created successfully', business: data });

  } catch (error) {
    console.error('Error in /api/business/create:', error);
    res.status(500).json({ message: error.message });
  }
}
