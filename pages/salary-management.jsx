'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, WalletCards, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';

export default function SalaryManagementPage() {
  const router = useRouter();
  const [salaries] = useState([
    { id: 1, name: 'John Doe', salaryType: 'monthly', salaryAmount: 25000, status: 'Pending' },
    { id: 2, name: 'Jane Smith', salaryType: 'daily', salaryAmount: 800, status: 'Paid' },
  ]);

  const [paymentHistory, setPaymentHistory] = useState([
     { id: 1, name: 'Jane Smith', date: '2024-07-15', amount: 800, type: 'daily' },
  ]);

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
                    Salary Management
                </CardTitle>
                 <div className="w-10"></div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
                <Button>
                    <WalletCards className="mr-2 h-4 w-4" />
                    Pay All Pending Salaries
                </Button>
            </div>
            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Salary Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salaries.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell className="capitalize">{s.salaryType}</TableCell>
                      <TableCell>₹{s.salaryAmount.toLocaleString()}</TableCell>
                       <TableCell>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${s.status === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                              {s.status}
                          </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" disabled={s.status === 'Paid'}>Pay</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
        
        <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
                 <div className="flex justify-between items-center">
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Payment History</CardTitle>
                     <Button variant="outline" size="sm">
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Export History
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Employee</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Type</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paymentHistory.map(p => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.date}</TableCell>
                                    <TableCell>{p.name}</TableCell>
                                    <TableCell>₹{p.amount.toLocaleString()}</TableCell>
                                    <TableCell className="capitalize">{p.type}</TableCell>
                                </TableRow>
                            ))}
                            {paymentHistory.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                                        No salary payments have been made yet.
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
  );
}
