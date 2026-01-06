
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pencil, Trash2, ArrowLeft, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function EmployeeListPage() {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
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

  const fetchEmployees = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/employees/get', { headers });
      if (!res.ok) throw new Error('Failed to fetch employees');
      const data = await res.json();
      setEmployees(data.employees);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [getHeaders]);

  useEffect(() => {
    if (currentBusiness) {
      fetchEmployees();
    }
  }, [currentBusiness, fetchEmployees]);

  const handleRemoveEmployee = async (id) => {
    const headers = getHeaders();
    if (!headers) return;
    if (!confirm("Are you sure you want to remove this employee?")) return;
    try {
      const res = await fetch(`/api/employees/delete?id=${id}`, {
        method: 'DELETE',
        headers: headers,
      });
      if (!res.ok) throw new Error('Failed to delete employee');
      setEmployees(employees.filter(emp => emp.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-6xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <CardTitle className="text-3xl text-center flex-grow font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
              Employee List
            </CardTitle>
            <div className="w-10"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <div className="relative w-full max-w-sm">
              <Input placeholder="Search employees..." className="pl-10" />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
            <Button variant="outline">
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Export as Excel
            </Button>
          </div>
          {error && <p className="text-red-500 text-center my-4">{error}</p>}
          <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Salary Type</TableHead>
                  <TableHead>Salary</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Pay Salary</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan="8" className="p-8 text-center">Loading...</TableCell></TableRow>
                ) : employees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.mobile}</TableCell>
                    <TableCell className="capitalize">{employee.role}</TableCell>
                    <TableCell className="capitalize">{employee.salary_type}</TableCell>
                    <TableCell>₹{parseFloat(employee.salary_amount).toLocaleString()}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">Mark</Button>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">Pay</Button>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="text-blue-500 hover:bg-blue-100">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveEmployee(employee.id)} className="text-red-500 hover:bg-red-100">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && employees.length === 0 && (
                  <TableRow>
                    <TableCell colSpan="8" className="p-8 text-center text-muted-foreground">
                      No employees added yet. Add an employee to get started.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
