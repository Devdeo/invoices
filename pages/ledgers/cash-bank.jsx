'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';

const cashBankLedgerData = {
    'Cash': [
        { date: '2024-01-01', description: 'Initial Balance', amount: 5000.00, balance: 5000.00 },
        { date: '2024-01-05', description: 'Payment from Customer A', amount: 1180.00, balance: 6180.00 },
    ],
    'Bank': [
        { date: '2024-01-01', description: 'Initial Balance', amount: 25000.00, balance: 25000.00 },
        { date: '2024-01-03', description: 'Rent Expense', amount: -2000.00, balance: 23000.00 },
        { date: '2024-01-06', description: 'Payment to Supplier X', amount: -500.00, balance: 22500.00 },
    ],
};

const accounts = Object.keys(cashBankLedgerData);

export default function CashBankLedgerPage() {
  const router = useRouter();
  const [selectedAccount, setSelectedAccount] = React.useState(accounts[0]);
  const ledgerEntries = cashBankLedgerData[selectedAccount] || [];
  const [dateRange, setDateRange] = useState('all');

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
                <div className="relative flex items-center justify-center">
                    <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.push('/reports')}>
                        <ArrowLeft className="h-6 w-6" />
                    </Button>
                    <div className="text-center">
                        <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                            Ledgers
                        </CardTitle>
                        <CardDescription className="flex items-center justify-center gap-2 mt-1">
                            Read-only, auto-generated ledgers for all accounts.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="cash-bank" onValueChange={(value) => router.push(`/ledgers/${value}`)}>
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="customer">Customer</TabsTrigger>
                        <TabsTrigger value="supplier">Supplier</TabsTrigger>
                        <TabsTrigger value="cash-bank">Cash/Bank</TabsTrigger>
                        <TabsTrigger value="gst">GST</TabsTrigger>
                    </TabsList>
                    <TabsContent value="cash-bank" className="mt-6">
                        <div className="grid gap-4">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                                    <SelectTrigger className="w-full sm:w-[280px]">
                                        <SelectValue placeholder="Select an account" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {accounts.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                    </SelectContent>
                                </Select>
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
                                </div>
                            </div>

                             {dateRange === 'custom' && (
                                <div className="flex items-center gap-2 animate-fade-in">
                                    <Input type="date" placeholder="From" className="w-full"/>
                                    <Input type="date" placeholder="To" className="w-full"/>
                                </div>
                            )}

                            <div className="flex w-full sm:w-auto items-center gap-2">
                                <div className="relative w-full">
                                    <Input placeholder="Search..." className="pl-10 pr-4 py-2" />
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                </div>
                                <Button variant="outline" className="flex-shrink-0">
                                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                                    Export as Excel
                                </Button>
                            </div>
                            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Description</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead className="text-right">Balance</TableHead>
                                    </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                    {ledgerEntries.map((entry, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{entry.date}</TableCell>
                                            <TableCell>{entry.description}</TableCell>
                                            <TableCell className={`text-right font-mono ${entry.amount >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                                {entry.amount >= 0 ? '+' : ''}{entry.amount.toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right font-mono">₹{entry.balance.toFixed(2)}</TableCell>
                                        </TableRow>
                                    ))}
                                    {ledgerEntries.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                                                No transactions for this account.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    </div>
  );
}
