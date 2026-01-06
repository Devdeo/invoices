
'use client';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

export default function BankDetailsPage() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const { session } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.target);
    const bankData = Object.fromEntries(formData.entries());
    const businessId = localStorage.getItem('businessId');

    if (!businessId) {
      setError('Business ID not found. Please start over.');
      return;
    }
    
    if (!session) {
      setError("You are not authenticated. Please log in.");
      return;
    }

    try {
        const res = await fetch('/api/business/add-bank', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ businessId, ...bankData }),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Failed to save bank details');
        }
        
        router.push('/pricing');

    } catch (error) {
        setError(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
      <Card className="w-full max-w-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Bank Account Details
          </CardTitle>
          <CardDescription className="text-center">Next, let's add your bank details for payments.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="bank-name">Bank Name</Label>
              <Input id="bank-name" name="bankName" placeholder="Enter your bank name" required/>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ifsc-code">IFSC Code</Label>
              <Input id="ifsc-code" name="ifscCode" placeholder="Enter your bank's IFSC code" required/>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="account-number">Account Number</Label>
              <Input id="account-number" name="accountNumber" type="password" placeholder="Enter your account number" required/>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="verify-account-number">Verify Account Number</Label>
              <Input id="verify-account-number" name="verifyAccountNumber" type="password" placeholder="Re-enter your account number" required/>
            </div>
            <Button type="submit" size="lg" className="w-full mt-4">
              Save and Continue
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
