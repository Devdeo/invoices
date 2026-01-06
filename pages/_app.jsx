
import '../styles/globals.css';
import { ThemeProvider } from 'next-themes';
import { AuthProvider, useAuth } from '@/components/AuthProvider';
import { BusinessProvider, useBusiness } from '@/components/BusinessProvider';
import { useRouter } from 'next/router';
import { useEffect, useCallback } from 'react';

const protectedRoutes = [
  '/dashboard',
  '/invoices',
  '/create-invoice',
  '/my-invoices',
  '/client-list',
  '/add-client',
  '/inventory',
  '/reports',
  '/employees',
  '/add-employee',
  '/employee-list',
  '/expenses',
  '/purchase',
  '/add-purchase',
  '/purchase-history',
  '/supplier-list',
  '/add-supplier',
  '/gst-filing',
  '/analytics',
  '/settings',
  '/accounting-journal',
  '/activity-log',
  '/attendance',
  '/bank-details',
  '/business-details',
  '/employee-list',
  '/help',
  '/invoice-template',
  '/ledgers/cash-bank',
  '/ledgers/customer',
  '/ledgers/gst',
  '/ledgers/supplier',
  '/purchase-activity-log',
  '/salary-management',
  '/settings/business',
  '/settings/gst',
  '/settings/invoice',
  '/settings/security',
  '/settings/theme',
];

// This is the gatekeeper component. It ensures that auth and business state are
// resolved before rendering the rest of the app.
function AppContent({ Component, pageProps }) {
  const { session, user, loading: authLoading } = useAuth();
  const { setCurrentBusiness, setBusinesses, loading: businessLoading } = useBusiness();
  const router = useRouter();
  const isProtectedRoute = protectedRoutes.includes(router.pathname);

  // This is the core logic that orchestrates the startup flow.
  const initializeAndRoute = useCallback(async () => {
    // If auth is still loading, we can't do anything yet.
    if (authLoading) {
      return;
    }

    // Case 1: Not authenticated, but trying to access a protected page.
    if (!user && isProtectedRoute) {
      router.push('/login');
      return;
    }

    // Case 2: User is authenticated. We must now determine their business context.
    if (user && session) {
      try {
        const res = await fetch('/api/business/get', {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });
        
        if (!res.ok) {
           // Handle API errors gracefully, maybe the server is down.
           console.error("Failed to fetch businesses from API");
           if (isProtectedRoute) router.push('/login'); // Fallback to login
           return;
        }

        const { businesses } = await res.json();

        // Subcase 2.1: User has NO businesses. They must be sent to setup.
        if (!businesses || businesses.length === 0) {
          setBusinesses([]);
          setCurrentBusiness(null);
          // Only redirect if they are not already on a setup or public page.
          if (router.pathname !== '/business-details' && router.pathname !== '/bank-details' && router.pathname !== '/pricing') {
            router.push('/business-details');
          }
          return;
        }

        // Subcase 2.2: User HAS one or more businesses. Set the active one.
        setBusinesses(businesses);
        const storedBusinessId = localStorage.getItem('currentBusinessId');
        
        let activeBusiness = storedBusinessId 
          ? businesses.find(b => String(b.id) === storedBusinessId) 
          : null;
        
        // If there's no stored ID, or the stored one is invalid, default to the first business.
        if (!activeBusiness) {
          activeBusiness = businesses[0];
          localStorage.setItem('currentBusinessId', activeBusiness.id);
        }
        
        setCurrentBusiness(activeBusiness);
        
      } catch (error) {
        console.error("Error during business initialization:", error);
        // On critical failure, clear state and send to login.
        setCurrentBusiness(null);
        setBusinesses([]);
        router.push('/login');
      }
    }
  }, [authLoading, user, session, isProtectedRoute, router, setCurrentBusiness, setBusinesses]);


  useEffect(() => {
    initializeAndRoute();
  }, [initializeAndRoute]); // The callback has its own dependencies, keeping this clean.


  // Render loading states while initialization is happening.
  if ((authLoading || businessLoading) && isProtectedRoute) {
    return (
      <div className="flex items-center justify-center min-h-screen">
          <div className="text-lg">Loading Application...</div>
      </div>
    );
  }
  
  // This might briefly show while the redirect is in flight.
  if (!user && isProtectedRoute) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Redirecting...</div>
      </div>
    );
  }

  // Once all checks pass, render the requested page.
  return <Component {...pageProps} />;
}


function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <BusinessProvider>
            <AppContent Component={Component} pageProps={pageProps} />
        </BusinessProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default MyApp;
