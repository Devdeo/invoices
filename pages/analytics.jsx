
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';


const analyticsData = {
  today: {
    totalSales: 4250.50,
    invoiceCount: 12,
    paidInvoices: 8,
    unpaidInvoices: 4,
    topProducts: [
      { name: 'Product A', sales: 1200 },
      { name: 'Product C', sales: 950 },
      { name: 'Product B', sales: 800 },
      { name: 'Product D', sales: 700 },
      { name: 'Product E', sales: 600 },
    ],
    topCustomers: [
      { name: 'Customer X', spend: 1500 },
      { name: 'Customer Y', spend: 1100 },
      { name: 'Customer Z', spend: 900 },
      { name: 'Customer W', spend: 500 },
      { name: 'Customer V', spend: 250 },
    ],
    paymentModes: { cash: 2000, upi: 1500, bank: 750.50 },
  },
  month: {
    totalSales: 110500.75,
    invoiceCount: 250,
    paidInvoices: 210,
    unpaidInvoices: 40,
    topProducts: [
      { name: 'Product A', sales: 35000 },
      { name: 'Product B', sales: 28000 },
      { name: 'Product F', sales: 15000 },
      { name: 'Product C', sales: 12000 },
      { name: 'Product G', sales: 10000 },
    ],
    topCustomers: [
      { name: 'Customer X', spend: 40000 },
      { name: 'Customer Z', spend: 25000 },
      { name: 'Customer Y', spend: 18000 },
      { name: 'Customer P', spend: 15000 },
      { name: 'Customer Q', spend: 12500 },
    ],
    paymentModes: { cash: 50000, upi: 40500.75, bank: 20000 },
  },
  custom: { // Add dummy data for custom range, in real app this would be fetched
    totalSales: 0,
    invoiceCount: 0,
    paidInvoices: 0,
    unpaidInvoices: 0,
    topProducts: [],
    topCustomers: [],
    paymentModes: { cash: 0, upi: 0, bank: 0 },
  }
};

export default function AnalyticsPage() {
  const router = useRouter();
  const [timeframe, setTimeframe] = useState('today');
  const data = analyticsData[timeframe] || analyticsData.today;

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <header className="w-full max-w-4xl py-4 mb-8 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-4xl font-bold text-center flex-grow text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
          Analytics
        </h1>
        <div className="w-10"></div>
      </header>
      
      <div className="w-full max-w-4xl grid gap-8">
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardContent className="p-4 flex flex-col items-center justify-center gap-4">
                 <RadioGroup value={timeframe} onValueChange={setTimeframe} className="grid grid-cols-3 gap-2 bg-muted p-1 rounded-lg">
                    <div>
                        <RadioGroupItem value="today" id="today" className="sr-only" />
                        <Label
                            htmlFor="today"
                            className={`block w-full px-6 py-2 rounded-md cursor-pointer text-center text-sm font-semibold transition-colors ${
                                timeframe === 'today' ? 'bg-primary text-primary-foreground shadow' : 'hover:bg-accent'
                            }`}
                        >
                            Today
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="month" id="month" className="sr-only" />
                        <Label
                            htmlFor="month"
                            className={`block w-full px-6 py-2 rounded-md cursor-pointer text-center text-sm font-semibold transition-colors ${
                                timeframe === 'month' ? 'bg-primary text-primary-foreground shadow' : 'hover:bg-accent'
                            }`}
                        >
                            This Month
                        </Label>
                    </div>
                    <div>
                        <RadioGroupItem value="custom" id="custom" className="sr-only" />
                        <Label
                            htmlFor="custom"
                            className={`block w-full px-6 py-2 rounded-md cursor-pointer text-center text-sm font-semibold transition-colors ${
                                timeframe === 'custom' ? 'bg-primary text-primary-foreground shadow' : 'hover:bg-accent'
                            }`}
                        >
                            Custom
                        </Label>
                    </div>
                </RadioGroup>
                {timeframe === 'custom' && (
                    <div className="flex items-center gap-4 animate-fade-in w-full max-w-md">
                        <Input type="date" placeholder="From Date" />
                        <Input type="date" placeholder="To Date" />
                        <Button>Go</Button>
                    </div>
                )}
            </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-muted-foreground">Total Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-purple-700 dark:text-purple-400">₹{data.totalSales.toLocaleString()}</p>
            </CardContent>
          </Card>
           <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-muted-foreground">Invoice Count</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{data.invoiceCount}</p>
            </CardContent>
          </Card>
          <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-muted-foreground">Invoices Status</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-around items-center pt-2">
                <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">{data.paidInvoices}</p>
                    <p className="text-sm text-muted-foreground">Paid</p>
                </div>
                <div className="h-12 w-px bg-border"></div>
                 <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-500">{data.unpaidInvoices}</p>
                    <p className="text-sm text-muted-foreground">Unpaid</p>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Top 5 Products</CardTitle>
            </CardHeader>
            <CardContent>
              {data.topProducts.length > 0 ? (
                <ol className="list-decimal list-inside space-y-2">
                  {data.topProducts.map(p => <li key={p.name}>{p.name} - <span className="font-semibold">₹{p.sales.toLocaleString()}</span></li>)}
                </ol>
              ) : (
                <p className="text-muted-foreground text-center py-4">No data for this period.</p>
              )}
            </CardContent>
          </Card>
          <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Top 5 Customers</CardTitle>
            </CardHeader>
            <CardContent>
               {data.topCustomers.length > 0 ? (
                <ol className="list-decimal list-inside space-y-2">
                  {data.topCustomers.map(c => <li key={c.name}>{c.name} - <span className="font-semibold">₹{c.spend.toLocaleString()}</span></li>)}
                </ol>
              ) : (
                <p className="text-muted-foreground text-center py-4">No data for this period.</p>
              )}
            </CardContent>
          </Card>
        </div>
        
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-around items-center pt-2">
                <div className="text-center">
                    <p className="text-2xl font-bold">₹{data.paymentModes.cash.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Cash</p>
                </div>
                 <div className="text-center">
                    <p className="text-2xl font-bold">₹{data.paymentModes.upi.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">UPI</p>
                </div>
                 <div className="text-center">
                    <p className="text-2xl font-bold">₹{data.paymentModes.bank.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Bank</p>
                </div>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
