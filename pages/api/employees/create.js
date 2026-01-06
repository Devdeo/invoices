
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
    
    // 2. Prepare employee data
    const { name, mobile, role, pin, salaryType: salary_type, salaryAmount: salary_amount } = req.body;
    const employeeData = { business_id, name, mobile, role, pin, salary_type, salary_amount };

    // 3. Insert into the database
    const { data, error } = await supabase
      .from('employees')
      .insert(employeeData)
      .select()
      .single();

    if (error) throw error;
    
    res.status(201).json({ message: 'Employee created successfully', employee: data });
  } catch (error) {
    console.error('Error in /api/employees/create:', error);
    res.status(500).json({ message: error.message });
  }
}
