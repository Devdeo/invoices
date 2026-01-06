
import { supabase } from '@/lib/supabaseClient';

// This is a helper function to get the user's business ID from their session.
// It centralizes the logic for authenticating a request and retrieving the associated business.
export async function getBusinessId(req) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return { business_id: null, error: { message: 'Not authenticated: No token provided', status: 401 } };
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    if (userError || !user) {
        return { business_id: null, error: { message: userError?.message || 'Not authenticated: Invalid token', status: 401 } };
    }

    // This ID comes from the frontend to specify which business is currently active.
    const currentBusinessId = req.headers['x-business-id'];
    if (!currentBusinessId) {
        return { business_id: null, error: { message: 'Active Business ID is missing from request header.', status: 400 } };
    }
    
    // Verify the user owns the business they claim to be acting on behalf of.
    const { data: business, error: businessError } = await supabase
        .from('businesses')
        .select('id')
        .eq('owner_id', user.id)
        .eq('id', currentBusinessId)
        .single();

    if (businessError) {
        console.error("Supabase error fetching business:", businessError);
        return { business_id: null, error: { message: 'Error verifying business ownership.', status: 500 } };
    }

    // If no business is found, the ID in the header is wrong or doesn't belong to the user.
    if (!business) {
         return { business_id: null, error: { message: 'Business not found or access denied.', status: 404 } };
    }
    
    // Return the validated business ID.
    return { business_id: business.id, error: null };
}
