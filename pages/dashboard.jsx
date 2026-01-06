
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FilePlus2, Archive, FileText, Briefcase, CreditCard, ShoppingCart, Landmark, BarChart2, Settings, LifeBuoy, ChevronDown, PlusCircle, Mic } from 'lucide-react';
import { useRouter } from 'next/router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';


const dashboardActions = [
  { label: 'Invoices', icon: FilePlus2, path: '/invoices' },
  { label: 'Inventory', icon: Archive, path: '/inventory' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Employees / Staff', icon: Briefcase, path: '/employees' },
  { label: 'Expenses', icon: CreditCard, path: '/expenses' },
  { label: 'Purchase / Supplier', icon: ShoppingCart, path: '/purchase' },
  { label: 'GST Filing', icon: Landmark, path: '/gst-filing' },
  { label: 'Analytics', icon: BarChart2, path: '/analytics' },
  { label: 'Settings', icon: Settings, path: '/settings' },
  { label: 'Help / Support', icon: LifeBuoy, path: '/help' },
];

export default function DashboardPage() {
  const [isListening, setIsListening] = useState(false);
  const router = useRouter();
  const { loading: authLoading } = useAuth();
  // The business context is now the single source of truth.
  const { businesses, currentBusiness, switchBusiness, addBusiness, loading: businessLoading } = useBusiness();

  const handleActionClick = (path) => {
    if (path) {
      router.push(path);
    }
  };
  
  // The main gatekeeper logic is now in `_app.jsx`. This page only needs to wait
  // for the business context to be ready before rendering. `useBusiness` provides
  // a `loading` state that is true until the currentBusiness is set.
  if (authLoading || businessLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-lg">Loading Dashboard...</div>
        </div>
    );
  }

  // This case is handled by `_app.jsx`, but as a final fallback:
  if (!currentBusiness) {
     return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="text-lg font-semibold">No active business found.</div>
            <p className="text-muted-foreground mt-2">Redirecting to business setup...</p>
        </div>
    );
  }


  return (
    <div className="relative min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <header className="py-4 mb-8 text-center">
        {currentBusiness ? (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex flex-col items-center h-auto py-2 max-w-full">
                        <div className="flex items-center max-w-full">
                            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight truncate">
                                {currentBusiness.name}
                            </h1>
                            <ChevronDown className="h-6 w-6 ml-2 text-muted-foreground flex-shrink-0" />
                        </div>
                        <p className="text-muted-foreground truncate max-w-full">{currentBusiness.address}</p>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64">
                    <DropdownMenuLabel>Select a Business</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {businesses.map(business => (
                        <DropdownMenuItem key={business.id} onSelect={() => switchBusiness(business)}>
                            {business.name}
                        </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={addBusiness}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Business
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ) : (
             <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                Welcome
            </h1>
        )}
      </header>
      <main className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 gap-6">
          {dashboardActions.map((action, index) => (
            <Button
              key={action.label}
              onClick={() => handleActionClick(action.path)}
              variant="outline"
              className="w-full h-24 text-xl font-semibold shadow-lg rounded-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-purple-700 dark:text-purple-300 hover:bg-white/70 hover:text-purple-900 dark:hover:bg-zinc-900/80 dark:hover:text-purple-200 border-white/30 flex items-center justify-start px-8 space-x-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <action.icon className="h-8 w-8" />
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      </main>
      <Button
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 animate-fade-in" style={{animationDelay: '500ms'}}
        onClick={() => setIsListening(true)}
      >
        <Mic className="h-8 w-8" />
        <span className="sr-only">AI Assistant</span>
      </Button>

      {isListening && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setIsListening(false)}
        >
          <div 
            className="bg-background p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center h-24 w-24">
              <div className="absolute h-full w-full bg-primary/30 rounded-full animate-ping opacity-75"></div>
              <div className="relative h-20 w-20 bg-primary rounded-full flex items-center justify-center">
                <Mic className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
            <p className="text-lg font-medium">Listening...</p>
          </div>
        </div>
      )}
    </div>
  );
}
