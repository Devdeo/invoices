'use client';
import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }
      
      // The onAuthStateChange listener in AuthProvider will handle the redirect.
      // We don't need to push the router here anymore.
      router.push('/dashboard');

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-fade-in">
        <div className="w-full max-w-sm text-center">
            <header className="mb-8 animate-fade-in-down">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <LogIn className="h-12 w-12 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Welcome Back
                </h1>
                <p className="text-muted-foreground mt-2">
                    Login to access your dashboard
                </p>
            </header>

            <form onSubmit={handleLogin} className="grid gap-4 animate-fade-in-up text-left">
                 {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                    />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </Button>
            </form>
            
            <div className="mt-6 text-sm text-center animate-fade-in-up">
                <Link href="/forgot-password">
                    <span className="font-medium text-primary hover:underline cursor-pointer">Forgot Password?</span>
                </Link>
            </div>
             <div className="mt-4 text-sm text-center animate-fade-in-up" style={{animationDelay: '100ms'}}>
                Don't have an account?{' '}
                <Link href="/signup">
                    <span className="font-medium text-primary hover:underline cursor-pointer">Sign Up</span>
                </Link>
            </div>
        </div>
    </div>
  );
}
