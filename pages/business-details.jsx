
'use client';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Upload } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';

export default function BusinessDetailsPage() {
  const [hasGst, setHasGst] = useState('no');
  const router = useRouter();
  const [error, setError] = useState(null);
  const { session, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.target);
    const businessData = Object.fromEntries(formData.entries());
    
    if (!session) {
      setError("You are not authenticated. Please log in.");
      return;
    }

    try {
      const res = await fetch('/api/business/create', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(businessData),
      });

      if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to save details');
      }

      const { business } = await res.json();

      localStorage.setItem('businessId', business.id);
      localStorage.setItem('hasGst', hasGst);

      router.push('/bank-details');

    } catch (error) {
        setError(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
      <Card className="w-full max-w-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Tell us about your Business
          </CardTitle>
          <CardDescription className="text-center">This is the first step to setting up your account.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="business-name">Name of Business</Label>
                <Input id="business-name" name="name" placeholder="Enter business name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mobile-number">Mobile Number</Label>
                <Input id="mobile-number" name="mobile" type="tel" placeholder="Enter mobile number" required />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label>Do you have a GST number?</Label>
              <RadioGroup name="has_gst" value={hasGst} onValueChange={setHasGst} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="gst-yes" />
                  <Label htmlFor="gst-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="gst-no" />
                  <Label htmlFor="gst-no">No</Label>
                </div>
              </RadioGroup>
            </div>
            {hasGst === 'yes' && (
              <div className="grid gap-2 animate-fade-in">
                <Label htmlFor="gst-number">GST Number</Label>
                <Input id="gst-number" name="gst_number" placeholder="Enter your GSTIN" />
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" name="address" placeholder="Enter business address" required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="owner-name">Owner Name</Label>
                <Input id="owner-name" name="owner_name" placeholder="Enter owner's name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pan-number">PAN Number</Label>
                <Input id="pan-number" name="pan_number" placeholder="Enter your PAN" required/>
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Logo (Optional)</Label>
              <Button variant="outline" asChild className="w-full justify-start text-left font-normal">
                  <label htmlFor="logo-upload" className="cursor-pointer">
                    <Upload className="mr-2 h-4 w-4"/>
                    Upload Logo
                    <input id="logo-upload" name="logo_url" type="file" className="sr-only" />
                  </label>
              </Button>
            </div>

            <div className="border-t pt-6 grid gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="website-url">Website URL (Optional)</Label>
                        <Input id="website-url" name="website_url" placeholder="https://example.com" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="insta-url">Instagram Page URL (Optional)</Label>
                        <Input id="insta-url" name="instagram_url" placeholder="https://instagram.com/yourpage" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="facebook-url">Facebook Page URL (Optional)</Label>
                        <Input id="facebook-url" name="facebook_url" placeholder="https://facebook.com/yourpage" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="x-url">X Page URL (Optional)</Label>
                        <Input id="x-url" name="x_url" placeholder="https://x.com/yourhandle" />
                    </div>
                </div>
            </div>
            
            <Button type="submit" size="lg" className="w-full mt-4" disabled={loading}>
              {loading ? 'Saving...' : 'Save and Continue'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
