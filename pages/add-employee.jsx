
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function AddEmployeePage() {
  const router = useRouter();
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    mobile: '',
    role: 'billing',
    pin: '',
    salaryType: 'monthly',
    salaryAmount: '',
  });
  const [recentlyAdded, setRecentlyAdded] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { session } = useAuth();
  const { currentBusiness } = useBusiness();

  const getHeaders = useCallback(() => {
    if (!session || !currentBusiness) return null;
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`,
      'X-Business-Id': currentBusiness.id,
    };
  }, [session, currentBusiness]);


  const fetchRecentlyAdded = useCallback(async () => {
    const headers = getHeaders();
    if(!headers) return;
    try {
      const res = await fetch('/api/employees/get?limit=3', { headers });
      if (res.ok) {
        const { employees } = await res.json();
        setRecentlyAdded(employees);
      }
    } catch (err) {
      console.error("Error fetching recent employees:", err);
    }
  }, [getHeaders]);

  useEffect(() => {
    if (currentBusiness) {
      fetchRecentlyAdded();
    }
  }, [currentBusiness, fetchRecentlyAdded]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  const handleRadioChange = (name, value) => {
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  const handleSelectChange = (name, value) => {
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  const handleAddEmployee = async () => {
    if (!newEmployee.name || !newEmployee.mobile || !newEmployee.pin) {
      setError("Name, mobile, and PIN are required.");
      return;
    }
    const headers = getHeaders();
    if (!headers) {
      setError("You must be logged in and have a business selected.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/employees/create', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(newEmployee),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to add employee");
      }
      setNewEmployee({ name: '', mobile: '', role: 'billing', pin: '', salaryType: 'monthly', salaryAmount: '' });
      await fetchRecentlyAdded();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:col-span-1">
          <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                  <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                  Add New Employee
                </CardTitle>
                <div className="w-10"></div>
              </div>
            </CardHeader>
            <CardContent>
              {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
              <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="employee-name">Employee Name</Label>
                    <Input id="employee-name" name="name" value={newEmployee.name} onChange={handleInputChange} placeholder="Enter name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="mobile-number">Mobile Number</Label>
                    <Input id="mobile-number" name="mobile" type="tel" value={newEmployee.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
                  </div>
                  <div className="grid gap-2">
                    <Label>Role</Label>
                    <RadioGroup name="role" value={newEmployee.role} onValueChange={(v) => handleRadioChange('role', v)} className="flex items-center space-x-4 pt-2">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="billing" id="role-billing" /><Label htmlFor="role-billing">Billing</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="helper" id="role-helper" /><Label htmlFor="role-helper">Helper</Label></div>
                    </RadioGroup>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="login-pin">Login PIN (4-digit)</Label>
                    <Input id="login-pin" name="pin" type="password" value={newEmployee.pin} onChange={handleInputChange} placeholder="Enter PIN" maxLength="4" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="salary-type">Salary Type</Label>
                    <Select onValueChange={(v) => handleSelectChange('salaryType', v)} value={newEmployee.salaryType}>
                      <SelectTrigger id="salary-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="salary-amount">Salary Amount</Label>
                    <Input id="salary-amount" name="salaryAmount" type="number" value={newEmployee.salaryAmount} onChange={handleInputChange} placeholder="0.00" />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <Button onClick={handleAddEmployee} size="lg" disabled={loading}>
                    <PlusCircle className="mr-2 h-5 w-5" /> {loading ? 'Adding...' : 'Add Employee'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recently Added Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Mobile</TableHead>
                      <TableHead>Role</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentlyAdded.map(employee => (
                      <TableRow key={employee.id}>
                        <TableCell>{employee.name}</TableCell>
                        <TableCell>{employee.mobile}</TableCell>
                        <TableCell className="capitalize">{employee.role}</TableCell>
                      </TableRow>
                    ))}
                    {recentlyAdded.length === 0 && (
                      <TableRow>
                        <TableCell colSpan="3" className="p-8 text-center text-muted-foreground">
                          Newly added employees will appear here.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
