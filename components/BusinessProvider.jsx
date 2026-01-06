
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const BusinessContext = createContext();

export function BusinessProvider({ children }) {
  const router = useRouter();
  const [businesses, setBusinesses] = useState([]);
  const [currentBusiness, setCurrentBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  // This effect ensures that the loading state is false once currentBusiness is set.
  useEffect(() => {
    if (currentBusiness) {
        setLoading(false);
    }
    // Also handle the case where initialization completes but there's no business (e.g., new user)
    // The AppContent component will handle the redirection, but we should stop loading.
    if (!currentBusiness && businesses.length === 0) {
       // A slight delay to allow AppContent's redirect to trigger first
       setTimeout(() => setLoading(false), 100);
    }
  }, [currentBusiness, businesses]);


  const switchBusiness = (business) => {
    if (business) {
        setLoading(true);
        localStorage.setItem('currentBusinessId', business.id);
        setCurrentBusiness(business);
        // A full page reload is the most reliable way to ensure all components re-fetch data with the new business context
        window.location.reload();
    }
  };

  const addBusiness = () => {
    localStorage.removeItem('currentBusinessId');
    setCurrentBusiness(null);
    router.push('/business-details');
  };

  const value = {
    businesses,
    currentBusiness,
    // The provider is loading if the business object isn't set yet after initial auth.
    loading,
    setBusinesses,
    setCurrentBusiness,
    addBusiness,
    switchBusiness,
  };

  return (
    <BusinessContext.Provider value={value}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
}
