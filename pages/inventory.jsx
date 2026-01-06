
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Pencil, Trash2, FileUp, Search, FileSpreadsheet, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function InventoryPage() {
    const router = useRouter();
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({ name: '', unit: '', purchase_price: '', sale_price: '', hsn_code: '', gst_rate: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { session } = useAuth();
    const { currentBusiness } = useBusiness();


    const getHeaders = useCallback(() => {
        if (!session || !currentBusiness) return null;
        return { 
            'Authorization': `Bearer ${session.access_token}`,
            'X-Business-Id': currentBusiness.id,
            'Content-Type': 'application/json',
        };
    }, [session, currentBusiness]);

    const fetchProducts = useCallback(async () => {
        const headers = getHeaders();
        if (!headers) return;

        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/products/get', { headers });
            if (!res.ok) throw new Error('Failed to fetch products');
            const data = await res.json();
            setProducts(data.products);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [getHeaders]);

    useEffect(() => {
        // Fetch products only when a current business is confirmed to exist.
        if (currentBusiness) {
            fetchProducts();
        }
    }, [currentBusiness, fetchProducts]);

    const handleAddProduct = async () => {
        if (!newProduct.name || !newProduct.unit || !newProduct.purchase_price || !newProduct.sale_price) {
            setError("All fields except HSN/GST are required.");
            return;
        }
        const headers = getHeaders();
        if (!headers) {
            setError("Authentication or Business ID is missing.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/products/create', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(newProduct)
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to add product');
            }
            setNewProduct({ name: '', unit: '', purchase_price: '', sale_price: '', hsn_code: '', gst_rate: '' });
            await fetchProducts();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleNewProductChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    const handleRemoveProduct = async (id) => {
        const headers = getHeaders();
        if (!headers) return;

        try {
            const res = await fetch(`/api/products/delete?id=${id}`, {
                method: 'DELETE',
                headers: headers
            });
            if (!res.ok) throw new Error('Failed to delete product');
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="lg:col-span-2">
                    <header className="py-4 mb-4 text-center">
                        <div className="flex items-center justify-between">
                            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                                <ArrowLeft className="h-6 w-6" />
                            </Button>
                            <h1 className="text-4xl font-bold text-center flex-grow text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                                Inventory Management
                            </h1>
                            <div className="w-10"></div>
                        </div>
                    </header>
                </div>
                
                <div className="lg:col-span-1 animate-fade-in-down">
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Add New Product</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {error && <p className="text-red-500 mb-4">{error}</p>}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="product-name">Product Name</Label>
                                    <Input id="product-name" name="name" value={newProduct.name} onChange={handleNewProductChange} placeholder="Enter product name" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="unit">Unit</Label>
                                    <Input id="unit" name="unit" value={newProduct.unit} onChange={handleNewProductChange} placeholder="e.g., pcs, kg" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="purchase_price">Purchase Price</Label>
                                    <Input id="purchase_price" name="purchase_price" type="number" value={newProduct.purchase_price} onChange={handleNewProductChange} placeholder="0.00" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sale_price">Sale Price</Label>
                                    <Input id="sale_price" name="sale_price" type="number" value={newProduct.sale_price} onChange={handleNewProductChange} placeholder="0.00" />
                                </div>
                                 <div className="grid gap-2">
                                    <Label htmlFor="hsn_code">HSN Code</Label>
                                    <Input id="hsn_code" name="hsn_code" value={newProduct.hsn_code} onChange={handleNewProductChange} placeholder="e.g., 9988" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="gst_rate">GST %</Label>
                                    <Input id="gst_rate" name="gst_rate" type="number" value={newProduct.gst_rate} onChange={handleNewProductChange} placeholder="e.g., 18" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex items-center justify-between">
                            <Button variant="outline">
                                <FileUp className="mr-2 h-4 w-4" /> Add from Excel
                            </Button>
                            <Button onClick={handleAddProduct} disabled={loading}>
                                <PlusCircle className="mr-2 h-4 w-4" /> {loading ? 'Adding...' : 'Add Product'}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                <div className="lg:col-span-1 animate-fade-in-up">
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Current Inventory</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-4">
                                <div className="relative w-full max-w-xs">
                                    <Input placeholder="Search products..." className="pl-10" />
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                </div>
                                <Button variant="outline">
                                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                                    Export
                                </Button>
                            </div>
                            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product Name</TableHead>
                                            <TableHead>Unit</TableHead>
                                            <TableHead>HSN</TableHead>
                                            <TableHead>GST %</TableHead>
                                            <TableHead>Sale Price</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {loading ? (
                                            <TableRow><TableCell colSpan={6} className="p-8 text-center">Loading...</TableCell></TableRow>
                                        ) : products.map((product) => (
                                            <TableRow key={product.id}>
                                                <TableCell className="font-medium">{product.name}</TableCell>
                                                <TableCell>{product.unit}</TableCell>
                                                <TableCell>{product.hsn_code}</TableCell>
                                                <TableCell>{product.gst_rate}%</TableCell>
                                                <TableCell>₹{product.sale_price}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" className="text-blue-500 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/50">
                                                        <Pencil className="h-5 w-5" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveProduct(product.id)} className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/50">
                                                        <Trash2 className="h-5 w-5" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {!loading && products.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={6} className="p-8 text-center text-muted-foreground">
                                                No products in inventory. Add your first product to see it here.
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
