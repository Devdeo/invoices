import { supabase } from '@/lib/supabaseClient';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const { email } = req.body;

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reset-password`,
        });

        if (error) throw error;
        
        res.status(200).json({ message: 'Password reset link sent.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
