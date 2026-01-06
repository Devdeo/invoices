
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, ArrowLeft, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function MyInvoicesPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { session } = useAuth();
  const { currentBusiness } = useBusiness();

  const getHeaders = useCallback(() => {
    if (!session || !currentBusiness) return null;
    return {
      'Authorization': `Bearer ${session.access_token}`,
      'X-Business-Id': currentBusiness.id
    };
  }, [session, currentBusiness]);

  const fetchInvoices = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/invoices/get', { headers });
      if (!res.ok) throw new Error('Failed to fetch invoices');
      const data = await res.json();
      setInvoices(data.invoices);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [getHeaders]);

  useEffect(() => {
    if (currentBusiness) {
      fetchInvoices();
    }
  }, [currentBusiness, fetchInvoices]);

  const handleRemoveInvoice = async (e, id) => {
    e.stopPropagation(); // Prevent row click from firing
    if (!confirm("Are you sure you want to delete this invoice?")) return;
    const headers = getHeaders();
    if (!headers) return;
    try {
        const res = await fetch(`/api/invoices/delete?id=${id}`, {
            method: 'DELETE',
            headers: headers
        });
        if (!res.ok) throw new Error('Failed to delete invoice');
        setInvoices(invoices.filter(inv => inv.id !== id));
    } catch (err) {
        setError(err.message);
    }
  };

  const handleViewInvoice = (id) => {
    router.push(`/invoice-template?id=${id}`);
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
              My Invoices
            </CardTitle>
            <div className="w-10"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <div className="relative w-full max-w-sm">
              <Input placeholder="Search invoices..." className="pl-10" />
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
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                    <TableRow><TableCell colSpan="6" className="p-8 text-center">Loading...</TableCell></TableRow>
                ) : invoices.map((invoice) => (
                  <TableRow key={invoice.id} onClick={() => handleViewInvoice(invoice.id)} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{invoice.invoice_number}</TableCell>
                    <TableCell>{invoice.client?.name || 'N/A'}</TableCell>
                    <TableCell>{new Date(invoice.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>₹{parseFloat(invoice.total).toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${invoice.payment_status === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                        {invoice.payment_status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={(e) => handleRemoveInvoice(e, invoice.id)} className="text-red-500 hover:bg-red-100">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan="6" className="p-8 text-center text-muted-foreground">
                      No invoices created yet. Create your first one to see it here.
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
