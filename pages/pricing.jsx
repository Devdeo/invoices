
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

const pricingPlans = [
  {
    name: 'Free',
    price: '₹0 / Lifetime',
    description: 'For pen-paper users & first-timers to build a habit.',
    features: [
      '1 Business',
      'Unlimited invoices',
      '1-2 basic invoice templates',
      'GST auto-calculation',
      'WhatsApp invoice share',
      'Basic Inventory',
      'Clients management',
      'Basic analytics',
      'View-only manual GST summary',
    ],
    limits: [
        'Watermark on Invoice PDF',
        'No GST Excel / WhatsApp export',
        'No multiple businesses',
        'No advanced analytics'
    ]
  },
  {
    name: 'Basic',
    price: '₹999 / year',
    priceMonthly: '₹199 / month',
    description: 'Ideal for small GST shops to remove pain points.',
    features: [
      'Everything in Free',
      'Watermark removed',
      'Custom logo on invoice',
      'Unlimited invoice templates',
      'GST reports (GSTR-1 & 3B)',
      'GST Excel export',
      'Email/WhatsApp GST data to CA',
      'Monthly/Yearly Reports',
    ],
    popular: true,
  },
  {
    name: 'Pro',
    price: '₹2,499 / year',
    priceMonthly: '₹399 / month',
    description: 'For serious businesses, multi-shop owners, and accountants.',
    features: [
        'Everything in Basic',
        'Multiple businesses (up to 3)',
        'Business switch feature',
        'Expenses module',
        'Purchase / Supplier module',
        'ITC summary',
        'Advanced analytics',
        'Priority WhatsApp support',
    ],
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const { session } = useAuth();

  const handleSelectPlan = async (plan) => {
    setError(null);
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
        const res = await fetch('/api/business/select-plan', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ businessId, plan: plan.name }),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Failed to save plan selection');
        }
        
        localStorage.removeItem('businessId');
        localStorage.removeItem('hasGst');
        router.push('/dashboard');

    } catch (error) {
        setError(error.message);
    }
  };
  
  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>
      <div className="flex-grow flex flex-col items-center justify-center">
        <header className="mb-12 text-center animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Choose Your Plan
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Last step! Select the perfect plan that fits your business needs. You can always upgrade or downgrade later.
          </p>
        </header>
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {pricingPlans.map((plan, index) => (
            <div key={plan.name} className="w-full animate-fade-in-up" style={{animationDelay: `${index * 150}ms`}}>
              <Card className={`bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-2 ${plan.popular ? 'border-primary shadow-primary/20' : 'border-transparent'} shadow-xl rounded-2xl flex flex-col h-full`}>
                {plan.popular && (
                  <div className="bg-primary text-primary-foreground text-xs font-bold text-center py-1 rounded-t-xl tracking-wider">MOST POPULAR</div>
                )}
                <CardHeader className="items-center text-center">
                  <CardTitle className="text-2xl font-bold text-primary dark:text-primary-foreground">
                    {plan.name}
                  </CardTitle>
                   <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                    <div>
                        <div className="text-center mb-6">
                            <p className="text-4xl font-extrabold">{plan.price}</p>
                            {plan.priceMonthly && <p className="text-muted-foreground">{plan.priceMonthly}</p>}
                        </div>
                        <ul className="space-y-3">
                        {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
                            <span>{feature}</span>
                            </li>
                        ))}
                        {plan.limits && plan.limits.map((limit, i) => (
                             <li key={i} className="flex items-start">
                                <span className="h-5 w-5 text-red-500 mr-3 flex-shrink-0 mt-1 font-bold">×</span>
                                <span className="text-muted-foreground">{limit}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col">
                  <Button size="lg" className="w-full mt-4" variant={plan.popular ? 'default' : 'outline'} onClick={() => handleSelectPlan(plan)}>
                    Select Plan & Go to Dashboard
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
