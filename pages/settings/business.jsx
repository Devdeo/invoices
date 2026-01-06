'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Building, Upload, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

export default function BusinessSettingsPage() {
    const router = useRouter();
    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <header className="py-4 mb-8 text-center w-full max-w-2xl relative">
                <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={() => router.push('/settings')}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Business Settings
                </h1>
            </header>
            <div className="w-full max-w-2xl">
                <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Building className="h-6 w-6 text-primary"/>
                            <div>
                                <CardTitle className="text-xl">Business Profile</CardTitle>
                                <CardDescription>Update your business profile and branding.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="business-name">Business Name</Label>
                                <Input id="business-name" placeholder="Your Business LLC" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="business-address">Address</Label>
                                <Input id="business-address" placeholder="123 Main St, Anytown" />
                            </div>
                        </div>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="business-phone">Phone</Label>
                                <Input id="business-phone" type="tel" placeholder="+1 (234) 567-890" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="business-email">Email</Label>
                                <Input id="business-email" type="email" placeholder="contact@yourbusiness.com" />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Logo</Label>
                            <Button variant="outline" asChild className="w-full justify-start text-left font-normal">
                                <label htmlFor="logo-upload" className="cursor-pointer">
                                  <Upload className="mr-2 h-4 w-4"/>
                                  Upload Logo
                                  <input id="logo-upload" type="file" className="sr-only" />
                                </label>
                            </Button>
                        </div>
                        <div className="border-t pt-6 grid gap-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="website-url">Website URL</Label>
                                    <Input id="website-url" placeholder="https://example.com" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="insta-url">Instagram Page URL</Label>
                                    <Input id="insta-url" placeholder="https://instagram.com/yourpage" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="facebook-url">Facebook Page URL</Label>
                                    <Input id="facebook-url" placeholder="https://facebook.com/yourpage" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="x-url">X Page URL</Label>
                                    <Input id="x-url" placeholder="https://x.com/yourhandle" />
                                </div>
                            </div>
                        </div>
                        <Button className="w-full sm:w-auto self-end">Save Business Settings</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
