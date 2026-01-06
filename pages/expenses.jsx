
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Trash2, Search, FileSpreadsheet, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';


const expenseTypes = ['Rent', 'Light bill', 'Tea', 'Petrol', 'Other'];

export default function ExpensesPage() {
    const router = useRouter();
    const [expenses, setExpenses] = useState([]);
    const [newExpense, setNewExpense] = useState({
        name: '',
        date: '',
        amount: '',
        payment_mode: 'Cash',
        notes: '',
        customName: ''
    });
    const [loading, setLoading] = useState(true);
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


    const fetchExpenses = useCallback(async () => {
        const headers = getHeaders();
        if (!headers) return;
        setLoading(true);
        try {
            const res = await fetch('/api/expenses/get', { headers });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Failed to fetch expenses');
            setExpenses(data.expenses);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [getHeaders]);

    useEffect(() => {
        if(currentBusiness) {
            fetchExpenses();
        }
    }, [currentBusiness, fetchExpenses]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewExpense({ ...newExpense, [name]: value });
    };

    const handleSelectChange = (name, value) => {
        setNewExpense({ ...newExpense, [name]: value });
    };

    const handleRadioChange = (name, value) => {
        setNewExpense({ ...newExpense, [name]: value });
    };

    const handleAddExpense = async () => {
        const expenseName = newExpense.name === 'Other' ? newExpense.customName : newExpense.name;
        if (!expenseName || !newExpense.date || !newExpense.amount) {
            setError("Expense name, date, and amount are required.");
            return;
        }
        const headers = getHeaders();
        if (!headers) {
            setError("You must be logged in with a business selected.");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const payload = { ...newExpense, name: expenseName };
            delete payload.customName;

            const res = await fetch('/api/expenses/create', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Failed to add expense');
            
            setNewExpense({ name: '', date: '', amount: '', payment_mode: 'Cash', notes: '', customName: '' });
            await fetchExpenses(); // Refresh the list
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveExpense = async (id) => {
        const headers = getHeaders();
        if (!headers) return;
        try {
            const res = await fetch(`/api/expenses/delete?id=${id}`, {
                method: 'DELETE',
                headers: headers,
            });
            if (!res.ok) throw new Error('Failed to delete expense');
            setExpenses(expenses.filter((exp) => exp.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <div className="w-full max-w-2xl mx-auto">
                <header className="py-4 mb-8">
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <h1 className="text-4xl font-bold text-center flex-grow text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                            Manage Expenses
                        </h1>
                        <div className="w-10"></div>
                    </div>
                </header>

                <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg mb-8 animate-fade-in-down">
                    <CardHeader>
                        <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Add New Expense</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        {error && <p className="text-red-500 text-center">{error}</p>}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="expense-name">Expense Name</Label>
                                <Select onValueChange={(v) => handleSelectChange('name', v)} value={newExpense.name}>
                                    <SelectTrigger id="expense-name">
                                        <SelectValue placeholder="Select an expense type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {expenseTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            {newExpense.name === 'Other' && (
                                <div className="grid gap-2 animate-fade-in">
                                    <Label htmlFor="custom-expense-name">Custom Expense Name</Label>
                                    <Input id="custom-expense-name" name="customName" value={newExpense.customName} onChange={handleInputChange} placeholder="Enter expense name" />
                                </div>
                            )}
                            <div className="grid gap-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" name="date" type="date" value={newExpense.date} onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="amount">Amount</Label>
                                <Input id="amount" name="amount" type="number" value={newExpense.amount} onChange={handleInputChange} placeholder="0.00" />
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                                <Label>Payment Mode</Label>
                                <RadioGroup name="payment_mode" value={newExpense.payment_mode} onValueChange={(v) => handleRadioChange('payment_mode', v)} className="flex items-center space-x-4 pt-2">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="Cash" id="mode-cash" /><Label htmlFor="mode-cash">Cash</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="UPI" id="mode-upi" /><Label htmlFor="mode-upi">UPI</Label></div>
                                </RadioGroup>
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                                <Label htmlFor="notes">Notes (Optional)</Label>
                                <Input id="notes" name="notes" value={newExpense.notes} onChange={handleInputChange} placeholder="Any additional details" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end">
                        <Button onClick={handleAddExpense} disabled={loading && expenses.length > 0}>
                            <PlusCircle className="mr-2 h-4 w-4" /> {loading && expenses.length > 0 ? 'Adding...' : 'Add Expense'}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
                    <CardHeader>
                        <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Expense List</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center mb-4">
                            <div className="relative w-full max-w-sm">
                                <Input placeholder="Search expenses..." className="pl-10" />
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            </div>
                            <Button variant="outline">
                                <FileSpreadsheet className="mr-2 h-4 w-4" />
                                Export as Excel
                            </Button>
                        </div>
                        <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Expense Name</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Payment Mode</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow><TableCell colSpan="5" className="p-8 text-center">Loading...</TableCell></TableRow>
                                    ) : expenses.length > 0 ? (
                                        expenses.map((expense) => (
                                            <TableRow key={expense.id} className="animate-fade-in">
                                                <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                                                <TableCell className="font-medium">{expense.name}</TableCell>
                                                <TableCell>₹{parseFloat(expense.amount).toFixed(2)}</TableCell>
                                                <TableCell>{expense.payment_mode}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveExpense(expense.id)} className="text-red-500 hover:bg-red-100">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan="5" className="p-8 text-center text-muted-foreground">
                                                No expenses recorded yet. Add your first expense to track it.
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
