
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function AddPurchasePage() {
  const router = useRouter();
  const [suppliers, setSuppliers] = useState([]);
  const [newPurchase, setNewPurchase] = useState({
    supplier_id: '',
    product_name: '',
    quantity: '',
    purchase_price: '',
    sale_price: '',
    date: '',
    payment_status: 'Pending',
    hsn_code: '',
  });
  const [partialAmount, setPartialAmount] = useState('');
  const [recentPurchases, setRecentPurchases] = useState([]);
  const [showGst, setShowGst] = useState(false);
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

  const fetchInitialData = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;
    setLoading(true);
    try {
        const [supplierRes, purchaseRes] = await Promise.all([
            fetch('/api/suppliers/get', { headers }),
            fetch('/api/purchases/get?limit=3', { headers })
        ]);

        if (supplierRes.ok) {
            const { suppliers } = await supplierRes.json();
            setSuppliers(suppliers);
        }
         if (purchaseRes.ok) {
            const { purchases } = await purchaseRes.json();
            setRecentPurchases(purchases);
        }
    } catch(err) {
        console.error("Failed to fetch initial data", err);
        setError("Failed to load supplier or purchase data.");
    } finally {
        setLoading(false);
    }
  }, [getHeaders]);


  useEffect(() => {
    if (currentBusiness) {
      setShowGst(currentBusiness.has_gst);
      fetchInitialData();
    }
  }, [currentBusiness, fetchInitialData]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPurchase({ ...newPurchase, [name]: value });
  };

  const handleSelectChange = (name, value) => {
    if (name === 'supplier_id' && value === 'add-new') {
      router.push('/add-supplier?fromPurchase=true');
      return;
    }
    setNewPurchase({ ...newPurchase, [name]: value });
  };

  const handleRadioChange = (name, value) => {
    setNewPurchase({ ...newPurchase, [name]: value });
  };

  const handleAddPurchase = async () => {
    if (!newPurchase.product_name || !newPurchase.quantity || !newPurchase.purchase_price || !newPurchase.date) {
      setError("Product, quantity, price, and date are required.");
      return;
    }
    const headers = getHeaders();
    if (!headers) {
      setError("You must be logged in to add a purchase.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const payload = { ...newPurchase };
      if (newPurchase.payment_status === 'Partially Paid') {
        payload.partial_amount = partialAmount;
      }

      const res = await fetch('/api/purchases/create', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to add purchase');
      }

      setNewPurchase({ supplier_id: '', product_name: '', quantity: '', purchase_price: '', sale_price: '', date: '', payment_status: 'Pending', hsn_code: '' });
      setPartialAmount('');
      await fetchInitialData();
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
                  Add New Purchase
                </CardTitle>
                <div className="w-10"></div>
              </div>
            </CardHeader>
            <CardContent>
              {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
              <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Select onValueChange={(v) => handleSelectChange('supplier_id', v)} value={newPurchase.supplier_id}>
                      <SelectTrigger id="supplier">
                        <SelectValue placeholder="Select a supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        {suppliers.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                        <SelectItem value="add-new">
                          <span className="flex items-center">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Supplier
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="product-name">Product Name</Label>
                    <Input id="product-name" name="product_name" value={newPurchase.product_name} onChange={handleInputChange} placeholder="Product" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" name="quantity" type="number" value={newPurchase.quantity} onChange={handleInputChange} placeholder="0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="purchase-price">Purchase Price</Label>
                    <Input id="purchase-price" name="purchase_price" type="number" value={newPurchase.purchase_price} onChange={handleInputChange} placeholder="0.00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sale-price">Sale Price</Label>
                    <Input id="sale-price" name="sale_price" type="number" value={newPurchase.sale_price} onChange={handleInputChange} placeholder="0.00" />
                  </div>
                  {showGst && (
                    <div className="grid gap-2">
                      <Label htmlFor="hsn-code">HSN Code</Label>
                      <Select onValueChange={(v) => handleSelectChange('hsn_code', v)} value={newPurchase.hsn_code}>
                        <SelectTrigger id="hsn-code">
                          <SelectValue placeholder="Select HSN" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="9988">9988 (5%)</SelectItem>
                          <SelectItem value="9977">9977 (12%)</SelectItem>
                          <SelectItem value="9966">9966 (18%)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" name="date" type="date" value={newPurchase.date} onChange={handleInputChange} />
                  </div>
                  <div className="grid gap-2 md:col-span-2">
                    <Label>Payment Status</Label>
                    <RadioGroup name="payment_status" value={newPurchase.payment_status} onValueChange={(v) => handleRadioChange('payment_status', v)} className="flex items-center flex-wrap gap-4 pt-2">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Draft" id="status-draft" /><Label htmlFor="status-draft">Draft</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Paid" id="status-paid" /><Label htmlFor="status-paid">Paid</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Pending" id="status-pending" /><Label htmlFor="status-pending">Pending</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Partially Paid" id="status-partially" /><Label htmlFor="status-partially">Partially Paid</Label></div>
                    </RadioGroup>
                  </div>
                  {newPurchase.payment_status === 'Partially Paid' && (
                    <div className="grid gap-2 animate-fade-in md:col-span-2">
                      <Label htmlFor="partial-amount">Amount Paid</Label>
                      <Input id="partial-amount" type="number" value={partialAmount} onChange={(e) => setPartialAmount(e.target.value)} placeholder="Enter amount paid" className="max-w-sm" />
                    </div>
                  )}
                </div>
                <div className="flex justify-end mt-6">
                  <Button onClick={handleAddPurchase} size="lg" disabled={loading}>
                    <PlusCircle className="mr-2 h-5 w-5" /> {loading ? 'Adding...' : 'Add Purchase'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Purchases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentPurchases.map(p => (
                      <TableRow key={p.id}>
                        <TableCell>{p.product_name}</TableCell>
                        <TableCell>{p.quantity}</TableCell>
                        <TableCell>₹{p.purchase_price && parseFloat(p.purchase_price).toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${p.payment_status === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                            {p.payment_status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                    {recentPurchases.length === 0 && (
                      <TableRow>
                        <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                          No recent purchases. Add one to get started.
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
