'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { UserPlus, Users, FileText, ArrowLeft, Wallet, CalendarCheck } from 'lucide-react';
import { useRouter } from 'next/router';

const employeeActions = [
  { label: 'Add New Employee', icon: UserPlus, path: '/add-employee' },
  { label: 'Employee List', icon: Users, path: '/employee-list' },
  { label: 'Salary Management', icon: Wallet, path: '/salary-management' },
  { label: 'Attendance', icon: CalendarCheck, path: '/attendance' },
  { label: 'Activity Log', icon: FileText, path: '/activity-log' },
];

export default function EmployeesPage() {
  const router = useRouter();
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [recentSalaries, setRecentSalaries] = useState([]);
  const [recentAttendance, setRecentAttendance] = useState([]);

  useEffect(() => {
    // Mock data, in a real app this would be fetched
    setRecentEmployees([
        { id: 1, name: 'John Doe', role: 'billing' },
    ]);
    setRecentSalaries([
        { id: 1, name: 'Jane Smith', amount: 2500.00, date: new Date().toISOString().split('T')[0] }
    ]);
    setRecentAttendance([
         { id: 1, name: 'John Doe', date: new Date().toISOString().split('T')[0], status: 'Present' }
    ]);
  }, []);

  const handleActionClick = (path) => {
    if (path) {
      router.push(path);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <div className="w-full max-w-4xl grid gap-8">
        <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl text-center flex-grow font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Manage Employees / Staff
                </CardTitle>
                <div className="w-10"></div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {employeeActions.map((action, index) => (
              <Button
                key={action.label}
                onClick={() => handleActionClick(action.path)}
                variant="outline"
                className="w-full h-24 text-lg font-semibold shadow-lg rounded-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-purple-700 dark:text-purple-300 hover:bg-white/70 hover:text-purple-900 dark:hover:bg-zinc-900/80 dark:hover:text-purple-200 border-white/30 flex items-center justify-start px-6 space-x-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <action.icon className="h-8 w-8" />
                <span>{action.label}</span>
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '200ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recently Added</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Role</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentEmployees.map(emp => (
                                <TableRow key={emp.id}>
                                    <TableCell>{emp.name}</TableCell>
                                    <TableCell className="capitalize">{emp.role}</TableCell>
                                </TableRow>
                            ))}
                             {recentEmployees.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        No recent employees.
                                    </TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="lg:col-span-1 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '300ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Salaries</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentSalaries.map(sal => (
                                <TableRow key={sal.id}>
                                    <TableCell>{sal.name}</TableCell>
                                    <TableCell>₹{sal.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                             {recentSalaries.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        No recent salaries paid.
                                    </TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

             <Card className="lg:col-span-1 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '400ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentAttendance.map(att => (
                                <TableRow key={att.id}>
                                    <TableCell>{att.name}</TableCell>
                                     <TableCell>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${att.status === 'Present' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-red-200 text-red-900 dark:bg-red-800/50 dark:text-red-200'}`}>
                                            {att.status}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                             {recentAttendance.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        No recent attendance.
                                    </TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
