
'use client';
import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Printer, Download, Share2 } from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function InvoiceTemplatePage() {
  const router = useRouter();
  const { id } = router.query;
  const { session } = useAuth();
  const { currentBusiness } = useBusiness();
  const [invoice, setInvoice] = useState(null);
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);

  const getHeaders = useCallback(() => {
    if (!session || !currentBusiness) return null;
    return {
      'Authorization': `Bearer ${session.access_token}`,
      'X-Business-Id': currentBusiness.id
    };
  }, [session, currentBusiness]);

  useEffect(() => {
    const fetchInvoiceData = async () => {
        const headers = getHeaders();
        if (!id || !headers) {
            setLoading(false);
            return;
        };

        setLoading(true);
        try {
            const invRes = await fetch(`/api/invoices/get?id=${id}`, { headers });
            const invData = await invRes.json();
            if (!invRes.ok) throw new Error(invData.message || 'Failed to fetch invoice');
            setInvoice(invData.invoice);

            if (invData.invoice.client_id) {
                const clientRes = await fetch(`/api/clients/get?id=${invData.invoice.client_id}`, { headers });
                const clientData = await clientRes.json();
                if(clientRes.ok) setClient(clientData.client);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    fetchInvoiceData();
  }, [id, getHeaders]);

  if (loading || !invoice || !currentBusiness) {
    return <div className="flex items-center justify-center min-h-screen">Loading invoice...</div>;
  }

  const gst = (invoice.subtotal - invoice.discount) * 0.18;

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in bg-muted/40 dark:bg-muted/20">
        <div className="w-full max-w-4xl flex justify-between items-center mb-6">
             <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
             <div className="flex gap-2">
                <Button variant="outline"><Printer className="mr-2 h-4 w-4" /> Print</Button>
                <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Download PDF</Button>
                <Button><Share2 className="mr-2 h-4 w-4" /> Share</Button>
            </div>
        </div>
      <Card className="w-full max-w-4xl bg-white dark:bg-zinc-900 shadow-2xl rounded-xl">
        <CardContent className="p-8 md:p-12">
          <header className="flex justify-between items-start mb-12">
            <div>
              {currentBusiness.logo_url ? <img src={currentBusiness.logo_url} alt="Business Logo" className="h-12 mb-4" /> : <div className="h-12 mb-4"></div>}
              <h2 className="font-bold text-lg">{currentBusiness.name}</h2>
              <p className="text-sm text-muted-foreground">{currentBusiness.address}</p>
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-bold text-primary tracking-tight">INVOICE</h1>
              <p className="text-muted-foreground mt-1"># {invoice.invoice_number}</p>
            </div>
          </header>

          <section className="flex justify-between mb-12">
            <div>
              <h3 className="font-semibold text-muted-foreground mb-1">Billed To</h3>
              <p className="font-bold">{client?.name}</p>
              <p className="text-sm text-muted-foreground">{client?.address}</p>
            </div>
            <div className="text-right">
                <h3 className="font-semibold text-muted-foreground mb-1">Invoice Date</h3>
                <p>{new Date(invoice.created_at).toLocaleDateString()}</p>
            </div>
          </section>

          <section className="mb-12">
            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/50">
                    <TableRow>
                        <TableHead className="w-[60%]">Description</TableHead>
                        <TableHead className="text-center">Quantity</TableHead>
                        <TableHead className="text-right">Unit Price</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {invoice.items.map((item, index) => (
                        <TableRow key={index}>
                        <TableCell className="font-medium">{item.itemName}</TableCell>
                        <TableCell className="text-center">{item.quantity}</TableCell>
                        <TableCell className="text-right font-mono">₹{parseFloat(item.price).toFixed(2)}</TableCell>
                        <TableCell className="text-right font-mono">₹{(item.quantity * item.price).toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </div>
          </section>

          <section className="flex justify-end mb-12">
            <div className="w-full max-w-xs grid gap-2">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-mono">₹{parseFloat(invoice.subtotal).toFixed(2)}</span>
                </div>
                {localStorage.getItem('hasGst') === 'yes' && (
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">GST (18%)</span>
                        <span className="font-mono">₹{gst.toFixed(2)}</span>
                    </div>
                )}
                 <div className="border-t my-2"></div>
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="font-mono text-primary">₹{parseFloat(invoice.total).toFixed(2)}</span>
                </div>
            </div>
          </section>

          <footer className="text-center text-muted-foreground text-sm border-t pt-8">
            <p className="font-semibold mb-2">Terms & Conditions</p>
            <p>Payment is due within 30 days. Late payments are subject to a fee.</p>
            <p className="mt-4 font-bold text-lg text-primary">Thank you for your business!</p>
          </footer>
        </CardContent>
      </Card>
    </div>
  );
}
