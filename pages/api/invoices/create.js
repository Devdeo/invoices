
import { supabase } from '@/lib/supabaseClient';
import { getBusinessId } from '@/lib/helpers/getBusinessId';

async function getNextInvoiceNumber(business_id) {
    const { data, error, count } = await supabase
        .from('invoices')
        .select('id', { count: 'exact', head: true })
        .eq('business_id', business_id);

    if (error) {
        // If the table doesn't exist yet, start with 1.
        // This can happen on first run.
        if (error.code === '42P01') {
            return `INV-001`;
        }
        throw error;
    }
    
    return `INV-${String((count || 0) + 1).padStart(3, '0')}`;
}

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
    
    // 2. Generate the next invoice number for this specific business
    const invoice_number = await getNextInvoiceNumber(business_id);
    
    // 3. Prepare invoice data with business_id and invoice_number
    const invoiceData = { ...req.body, business_id, invoice_number };

    // 4. Insert into the database
    const { data, error } = await supabase
      .from('invoices')
      .insert(invoiceData)
      .select()
      .single();

    if (error) throw error;
    
    res.status(201).json({ message: 'Invoice created successfully', invoice: data });
  } catch (error) {
    console.error('Error in /api/invoices/create:', error);
    res.status(500).json({ message: error.message });
  }
}
