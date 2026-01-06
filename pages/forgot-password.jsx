'use client';
import { useState } from 'react';
import { MailQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  const handleReset = async (e) => {
    e.preventDefault();
    setError(null);
    try {
        const res = await fetch('/api/auth/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.message || 'Failed to send reset link');
        }

        setEmailSent(true);
    } catch(error) {
        setError(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-fade-in">
        <div className="w-full max-w-sm text-center">
            <header className="mb-8 animate-fade-in-down">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <MailQuestion className="h-12 w-12 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Forgot Password?
                </h1>
                <p className="text-muted-foreground mt-2">
                    {emailSent ? "Check your inbox for a reset link." : "No worries, we'll send you reset instructions."}
                </p>
            </header>

            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

            {!emailSent ? (
                <form onSubmit={handleReset} className="grid gap-4 animate-fade-in-up text-left">
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <Button type="submit" size="lg" className="w-full mt-2">
                        Send Reset Link
                    </Button>
                </form>
            ) : (
                <div className="animate-fade-in-up">
                    <p className="text-muted-foreground">
                        If you don't receive an email within a few minutes, please check your spam folder.
                    </p>
                </div>
            )}
            
             <div className="mt-6 text-sm text-center animate-fade-in-up" style={{animationDelay: '100ms'}}>
                <Link href="/login">
                    <span className="font-medium text-primary hover:underline cursor-pointer">Back to Login</span>
                </Link>
            </div>
        </div>
    </div>
  );
}
