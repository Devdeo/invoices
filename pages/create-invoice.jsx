
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useRouter } from 'next/router';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function CreateInvoicePage() {
    const router = useRouter();
    const [items, setItems] = useState([{ itemName: '', quantity: 1, price: '' }]);
    const [paymentStatus, setPaymentStatus] = useState('Pending');
    const [partialAmount, setPartialAmount] = useState('');
    const [discount, setDiscount] = useState('');
    const [recentInvoices, setRecentInvoices] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [inventoryProducts, setInventoryProducts] = useState([]);
    const [showGst, setShowGst] = useState(false);
    const [subtotal, setSubtotal] = useState(0);
    const [total, setTotal] = useState(0);
    const [selectedClientId, setSelectedClientId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { session } = useAuth();
    const { currentBusiness } = useBusiness();

    useEffect(() => {
        if (currentBusiness) {
            const gstStatus = localStorage.getItem('hasGst');
            setShowGst(gstStatus === 'yes');
        }
    }, [currentBusiness]);

    const getHeaders = useCallback(() => {
        if (!session || !currentBusiness) return null;
        return {
            'Authorization': `Bearer ${session.access_token}`,
            'X-Business-Id': currentBusiness.id,
            'Content-Type': 'application/json',
        };
    }, [session, currentBusiness]);

    const fetchInitialData = useCallback(async () => {
        const headers = getHeaders();
        if (!headers) return;
        
        try {
            const [custRes, invRes, recentInvRes] = await Promise.all([
                fetch('/api/clients/get', { headers }),
                fetch('/api/products/get', { headers }),
                fetch('/api/invoices/get?limit=3', { headers })
            ]);

            if (custRes.ok) {
                const { clients } = await custRes.json();
                setCustomers(clients);
            }
            if (invRes.ok) {
                const { products } = await invRes.json();
                setInventoryProducts(products);
            }
            if (recentInvRes.ok) {
                const { invoices } = await recentInvRes.json();
                setRecentInvoices(invoices);
            }
        } catch (err) {
            console.error("Failed to fetch initial data", err);
            setError("Failed to load necessary data. Please try again.");
        }
    }, [getHeaders]);

    useEffect(() => {
        if (currentBusiness) {
            fetchInitialData();
        }
    }, [currentBusiness, fetchInitialData]);

    useEffect(() => {
        const newSubtotal = items.reduce((acc, item) => {
            const price = parseFloat(item.price) || 0;
            const quantity = parseInt(item.quantity, 10) || 0;
            return acc + (price * quantity);
        }, 0);
        setSubtotal(newSubtotal);
    }, [items]);

    useEffect(() => {
        const discountAmount = parseFloat(discount) || 0;
        const gstAmount = showGst ? (subtotal - discountAmount) * 0.18 : 0;
        const newTotal = subtotal - discountAmount + gstAmount;
        setTotal(newTotal < 0 ? 0 : newTotal);
    }, [subtotal, discount, showGst]);
    
    const handleCustomerChange = (value) => {
        if (value === 'add-new') {
            router.push('/add-client?fromInvoice=true');
        } else {
            setSelectedClientId(value);
        }
    };
    
    const handleAddItem = () => setItems([...items, { itemName: '', quantity: 1, price: '' }]);
    
    const handleRemoveItem = (index) => setItems(items.filter((_, i) => i !== index));
    
    const handleItemChange = (index, event) => {
        const newItems = [...items];
        newItems[index][event.target.name] = event.target.value;
        setItems(newItems);
    };

    const handleItemSelect = (index, value) => {
        const selectedProduct = inventoryProducts.find(p => p.name === value);
        const newItems = [...items];
        newItems[index].itemName = value;
        if (selectedProduct) {
             newItems[index].price = selectedProduct.sale_price;
        }
        setItems(newItems);
    };

    const handleSaveInvoice = async () => {
        if (!selectedClientId) {
            setError("Please select a customer.");
            return;
        }
        const headers = getHeaders();
        if (!headers) {
            setError("You must be logged in and have a business selected.");
            return;
        }
        setLoading(true);
        setError(null);

        const invoiceData = {
            client_id: selectedClientId,
            items: items,
            subtotal: subtotal,
            discount: parseFloat(discount) || 0,
            total: total,
            payment_status: paymentStatus,
            partial_amount_paid: paymentStatus === 'Partially Paid' ? parseFloat(partialAmount) : null,
        };

        try {
            const res = await fetch('/api/invoices/create', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(invoiceData),
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "Failed to save invoice.");
            }

            setItems([{ itemName: '', quantity: 1, price: '' }]);
            setPaymentStatus('Pending');
            setPartialAmount('');
            setDiscount('');
            setSelectedClientId('');
            await fetchInitialData(); // Refetch recent invoices

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
      
    const handleViewInvoice = (invoiceId) => {
        router.push(`/invoice-template?id=${invoiceId}`);
    };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="lg:col-span-2">
                <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                                <ArrowLeft className="h-6 w-6" />
                            </Button>
                            <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                                Create New Invoice
                            </CardTitle>
                            <div className="w-10"></div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-8">
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="customer">Customer</Label>
                            <Select onValueChange={handleCustomerChange} value={selectedClientId}>
                                <SelectTrigger id="customer">
                                    <SelectValue placeholder="Select a customer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {customers.map((customer) => (
                                        <SelectItem key={customer.id} value={customer.id}>{customer.name}</SelectItem>
                                    ))}
                                    <SelectItem value="add-new">
                                        <span className="flex items-center">
                                            <PlusCircle className="mr-2 h-4 w-4" />
                                            Add New Customer
                                        </span>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Payment Status</Label>
                          <RadioGroup value={paymentStatus} onValueChange={setPaymentStatus} className="flex items-center flex-wrap gap-4 pt-2">
                            <div className="flex items-center space-x-2"><RadioGroupItem value="Draft" id="status-draft" /><Label htmlFor="status-draft">Draft</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="Paid" id="status-paid" /><Label htmlFor="status-paid">Paid</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="Pending" id="status-pending" /><Label htmlFor="status-pending">Pending</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="Partially Paid" id="status-partially" /><Label htmlFor="status-partially">Partially Paid</Label></div>
                          </RadioGroup>
                        </div>
                    </div>

                    {paymentStatus === 'Partially Paid' && (
                        <div className="grid gap-2 animate-fade-in">
                            <Label htmlFor="partial-amount">Amount Paid</Label>
                            <Input id="partial-amount" type="number" value={partialAmount} onChange={(e) => setPartialAmount(e.target.value)} placeholder="Enter amount paid" className="max-w-sm"/>
                        </div>
                    )}
                    
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-purple-800 dark:text-purple-300">Items</h3>
                        <div className="grid gap-6">
                            {items.map((item, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30 animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
                                    <div className="grid gap-2 col-span-12 md:col-span-7">
                                        <Label htmlFor={`item-name-${index}`}>Item Name</Label>
                                        <Select onValueChange={(value) => handleItemSelect(index, value)} value={item.itemName}>
                                            <SelectTrigger id={`item-name-${index}`}>
                                                <SelectValue placeholder="Select an item or service" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {inventoryProducts.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-2 col-span-6 md:col-span-2">
                                        <Label htmlFor={`quantity-${index}`}>Quantity</Label>
                                        <Input id={`quantity-${index}`} name="quantity" type="number" value={item.quantity} onChange={(e) => handleItemChange(index, e)} placeholder="1" />
                                    </div>
                                    <div className="grid gap-2 col-span-6 md:col-span-2">
                                        <Label htmlFor={`price-${index}`}>Price/Unit</Label>
                                        <Input id={`price-${index}`} name="price" type="number" value={item.price} onChange={(e) => handleItemChange(index, e)} placeholder="0.00" />
                                    </div>
                                    <div className="col-span-12 md:col-span-1 flex justify-end md:justify-center">
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)} className="text-red-500 hover:bg-red-100">
                                            <Trash2 className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="outline" onClick={handleAddItem} className="mt-4">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                        </Button>
                    </div>

                    <div className="flex justify-end pt-4">
                        <div className="w-full max-w-sm space-y-4">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="discount">Discount (₹)</Label>
                                <Input 
                                  id="discount" 
                                  type="number" 
                                  value={discount} 
                                  onChange={(e) => setDiscount(e.target.value)} 
                                  placeholder="0.00" 
                                  className="max-w-[150px]"
                                />
                            </div>
                            <div className="border-t border-dashed pt-4 space-y-2">
                                <div className="flex justify-between font-medium">
                                    <span>Subtotal</span>
                                    <span className="font-mono">₹{subtotal.toFixed(2)}</span>
                                </div>
                                {showGst && (
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>GST (18%)</span>
                                        <span className="font-mono">₹{((subtotal - (parseFloat(discount) || 0)) * 0.18).toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="border-t my-2"></div>
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="font-mono text-primary">₹{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    </CardContent>
                    <CardFooter className="flex justify-end">
                    <Button size="lg" onClick={handleSaveInvoice} disabled={loading}>{loading ? 'Saving...' : 'Save Invoice'}</Button>
                    </CardFooter>
                </Card>
            </div>
            {recentInvoices.length > 0 && (
                 <div className="lg:col-span-2">
                    <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Invoices</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Invoice #</TableHead>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentInvoices.map(invoice => (
                                            <TableRow key={invoice.id} onClick={() => handleViewInvoice(invoice.id)} className="cursor-pointer hover:bg-muted/50">
                                                <TableCell>{invoice.invoice_number}</TableCell>
                                                <TableCell>{invoice.client?.name || 'N/A'}</TableCell>
                                                <TableCell>₹{parseFloat(invoice.total).toFixed(2)}</TableCell>
                                                <TableCell>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${invoice.payment_status === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                                                        {invoice.payment_status}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                 </div>
            )}
        </div>
    </div>
  );
}
