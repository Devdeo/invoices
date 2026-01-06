'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Info, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const journalEntries = [
    { date: '2024-01-01', type: 'Invoice', from: 'Customer A', to: 'Sales', amount: 1000.00 },
    { date: '2024-01-01', type: 'GST', from: 'Customer A', to: 'GST Payable', amount: 180.00 },
    { date: '2024-01-02', type: 'Purchase', from: 'Purchases', to: 'Supplier X', amount: 500.00 },
    { date: '2024-01-03', type: 'Expense', from: 'Rent', to: 'Bank', amount: 2000.00 },
    { date: '2024-01-05', type: 'Payment', from: 'Bank', to: 'Customer A', amount: 1180.00 },
];

export default function AccountingJournalPage() {
  const router = useRouter();
  const [dateRange, setDateRange] = useState('all');

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
           <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <div className="flex-grow text-center">
                    <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                        Accounting Journal
                    </CardTitle>
                    <CardDescription className="flex items-center justify-center gap-2 mt-1">
                        Read-only, auto-generated log of all transactions.
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>Automatically generated for accounting & CA use.</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </CardDescription>
                </div>
                <div className="w-10"></div>
            </div>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Select value={dateRange} onValueChange={setDateRange}>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Select date range" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Time</SelectItem>
                            <SelectItem value="this-month">This Month</SelectItem>
                            <SelectItem value="last-month">Last Month</SelectItem>
                            <SelectItem value="financial-year">This Financial Year</SelectItem>
                            <SelectItem value="custom">Custom Range</SelectItem>
                        </SelectContent>
                    </Select>
                     {dateRange === 'custom' && (
                        <div className="flex items-center gap-2">
                            <Input type="date" placeholder="From" className="w-full"/>
                             <Input type="date" placeholder="To" className="w-full"/>
                        </div>
                    )}
                </div>
                 <div className="flex w-full sm:w-auto items-center gap-2">
                    <div className="relative w-full sm:w-auto">
                        <Input placeholder="Search entries..." className="pl-10 pr-4 py-2" />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                    <Button variant="outline">
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Export as Excel
                    </Button>
                </div>
            </div>
            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>From Account</TableHead>
                    <TableHead>To Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {journalEntries.map((entry, index) => (
                    <TableRow key={index}>
                      <TableCell>{entry.date}</TableCell>
                      <TableCell>{entry.type}</TableCell>
                      <TableCell>{entry.from}</TableCell>
                      <TableCell>{entry.to}</TableCell>
                      <TableCell className="text-right font-mono">₹{entry.amount.toFixed(2)}</TableCell>
                  </TableRow>
                  ))}
                  {journalEntries.length === 0 && (
                     <TableRow>
                        <TableCell colSpan="5" className="p-8 text-center text-muted-foreground">
                           No accounting entries found. Transactions will appear here automatically.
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
