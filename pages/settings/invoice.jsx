'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileText, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

export default function InvoiceSettingsPage() {
    const router = useRouter();

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <header className="py-4 mb-8 text-center w-full max-w-2xl relative">
                <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={() => router.push('/settings')}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Invoice Settings
                </h1>
            </header>
            <div className="w-full max-w-2xl">
                 <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <FileText className="h-6 w-6 text-primary"/>
                            <div>
                                <CardTitle className="text-xl">Invoice Settings</CardTitle>
                                <CardDescription>Customize your invoices and payment terms.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div className="grid gap-2">
                                <Label htmlFor="invoice-prefix">Invoice Prefix</Label>
                                <Input id="invoice-prefix" defaultValue="INV-" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Default Payment Mode</Label>
                                <RadioGroup defaultValue="cash" className="flex items-center space-x-4 pt-2">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="cash" id="mode-cash" /><Label htmlFor="mode-cash">Cash</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="upi" id="mode-upi" /><Label htmlFor="mode-upi">UPI</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="card" id="mode-card" /><Label htmlFor="mode-card">Card</Label></div>
                                </RadioGroup>
                            </div>
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="terms">Terms & Conditions</Label>
                            <Input id="terms" placeholder="e.g., Payment is due within 30 days." />
                        </div>
                        <Button className="w-full sm:w-auto self-end">Save Invoice Settings</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
