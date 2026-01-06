
'use client';
import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage('');
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }
      
      setMessage('Signup successful! Please check your email to verify your account, then log in.');

    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
        <div className="w-full max-w-sm text-center">
            <header className="mb-8">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <UserPlus className="h-12 w-12 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Create an Account
                </h1>
                <p className="text-muted-foreground mt-2">
                    Start managing your business in seconds.
                </p>
            </header>
            
            {message && <p className="text-green-500 text-center mb-4">{message}</p>}
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            {!message ? (
              <form onSubmit={handleSignup} className="grid gap-6 text-left">
                  <div className="grid grid-cols-1 gap-4">
                     <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="you@example.com" required/>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" placeholder="Choose a strong password" required/>
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full mt-2">
                      Sign Up
                  </Button>
              </form>
            ) : (
                <Button size="lg" className="w-full" onClick={() => router.push('/login')}>
                    Go to Login
                </Button>
            )}
            
             <div className="mt-4 text-sm text-center">
                Already have an account?{' '}
                <Link href="/login">
                    <span className="font-medium text-primary hover:underline cursor-pointer">Login</span>
                </Link>
            </div>
        </div>
    </div>
  );
}
