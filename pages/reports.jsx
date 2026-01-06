'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Download, Share2, FileSpreadsheet, BookOpen, BookUser, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/router';

export default function ReportsPage() {
    const [reportType, setReportType] = useState('daily');
    const [customDates, setCustomDates] = useState({ from: '', to: '' });
    const router = useRouter();

    const handleDateChange = (e) => {
        setCustomDates({ ...customDates, [e.target.name]: e.target.value });
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <CardTitle className="text-3xl text-center flex-grow font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                            Reports
                        </CardTitle>
                        <div className="w-10"></div>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-purple-800 dark:text-purple-300">Sales Reports</h3>
                        <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30 grid gap-6">
                            <div>
                                <Label className="font-semibold">Select Report Type</Label>
                                <RadioGroup value={reportType} onValueChange={setReportType} className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <div>
                                        <RadioGroupItem value="daily" id="daily" className="sr-only" />
                                        <Label
                                            htmlFor="daily"
                                            className={`flex items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                                reportType === 'daily' ? 'border-primary bg-primary/10 text-primary-foreground' : 'border-border'
                                            }`}
                                        >
                                            <span className="font-semibold">Daily</span>
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="monthly" id="monthly" className="sr-only" />
                                        <Label
                                            htmlFor="monthly"
                                            className={`flex items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                                reportType === 'monthly' ? 'border-primary bg-primary/10 text-primary-foreground' : 'border-border'
                                            }`}
                                        >
                                            <span className="font-semibold">Monthly</span>
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="custom" id="custom" className="sr-only" />
                                        <Label
                                            htmlFor="custom"
                                            className={`flex items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                                reportType === 'custom' ? 'border-primary bg-primary/10 text-primary-foreground' : 'border-border'
                                            }`}
                                        >
                                            <span className="font-semibold">Custom</span>
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {reportType === 'custom' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                                    <div className="grid gap-2">
                                        <Label htmlFor="from-date">From</Label>
                                        <Input id="from-date" name="from" type="date" value={customDates.from} onChange={handleDateChange} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="to-date">To</Label>
                                        <Input id="to-date" name="to" type="date" value={customDates.to} onChange={handleDateChange} />
                                    </div>
                                </div>
                            )}
                            
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="w-full sm:w-auto">
                                    <Download className="mr-2 h-5 w-5" />
                                    Download PDF
                                </Button>
                                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                <FileSpreadsheet className="mr-2 h-5 w-5" />
                                    Export as Excel
                                </Button>
                                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                <Share2 className="mr-2 h-5 w-5" />
                                    Share on WhatsApp
                                </Button>
                            </div>
                        </div>
                    </div>
                     <div className="animate-fade-in-up">
                        <h3 className="text-lg font-semibold mb-4 text-purple-800 dark:text-purple-300">Accounting Reports</h3>
                         <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30 grid grid-cols-1 md:grid-cols-2 gap-4">
                           <Button size="lg" variant="outline" onClick={() => router.push('/accounting-journal')}>
                                <BookOpen className="mr-2 h-5 w-5" />
                                View Accounting Journal
                           </Button>
                           <Button size="lg" variant="outline" onClick={() => router.push('/ledgers/customer')}>
                                <BookUser className="mr-2 h-5 w-5" />
                                View Ledgers
                           </Button>
                        </div>
                         <p className="text-xs text-muted-foreground mt-2 text-center">These reports are auto-generated for accounting & CA use. They are read-only and cannot be edited.</p>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
