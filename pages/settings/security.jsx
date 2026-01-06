'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, LogOut, ChevronRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/lib/supabaseClient';

export default function SecuritySettingsPage() {
    const router = useRouter();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
             <header className="py-4 mb-8 text-center w-full max-w-2xl relative">
                <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={() => router.push('/settings')}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    User & Security
                </h1>
            </header>
            <div className="w-full max-w-2xl">
                <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                    <CardHeader>
                         <div className="flex items-center gap-4">
                            <User className="h-6 w-6 text-primary"/>
                            <div>
                                <CardTitle className="text-xl">User & Security</CardTitle>
                                <CardDescription>Manage your account and security settings.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <Button variant="outline" className="w-full justify-between">
                            <span>Change Password</span>
                            <ChevronRight className="h-4 w-4"/>
                        </Button>
                         <Button variant="destructive" className="w-full justify-start" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4"/>
                            Logout
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
