
'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { useAuth } from '@/components/AuthProvider';
import { useBusiness } from '@/components/BusinessProvider';

export default function AddClientPage() {
  const router = useRouter();
  const { fromInvoice } = router.query;
  const [newClient, setNewClient] = useState({ name: '', mobile: '', address: '', gstin: '' });
  const [recentlyAdded, setRecentlyAdded] = useState([]);
  const [showGst, setShowGst] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { session } = useAuth();
  const { currentBusiness } = useBusiness();

  const getHeaders = useCallback(() => {
    if (!session || !currentBusiness) return null;
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`,
      'X-Business-Id': currentBusiness.id,
    };
  }, [session, currentBusiness]);

  const fetchRecentlyAdded = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;

    try {
        const res = await fetch('/api/clients/get?limit=3', { headers });
        if (res.ok) {
            const { clients } = await res.json();
            setRecentlyAdded(clients);
        }
    } catch (err) {
        console.error("Error fetching recent clients:", err);
    }
  }, [getHeaders]);

  useEffect(() => {
    if (currentBusiness) {
      const gstStatus = currentBusiness.has_gst;
      setShowGst(gstStatus);
      fetchRecentlyAdded();
    }
  }, [currentBusiness, fetchRecentlyAdded]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClient({ ...newClient, [name]: value });
  };

  const handleAddClient = async () => {
    if (!newClient.name) {
      setError("Client name is required.");
      return;
    }
    const headers = getHeaders();
    if (!headers) {
      setError("You must be logged in and have a business selected to add a client.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/clients/create', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(newClient),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to add client');
      }
      setNewClient({ name: '', mobile: '', address: '', gstin: '' });
      await fetchRecentlyAdded(); // Refresh the list
      if (fromInvoice) {
        router.push('/create-invoice');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (fromInvoice) {
      router.push('/create-invoice');
    } else {
      router.back();
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:col-span-1">
          <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={handleBack}>
                  <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                  Add New Client
                </CardTitle>
                <div className="w-10"></div>
              </div>
            </CardHeader>
            <CardContent>
              {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
              <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30">
                <div className="grid grid-cols-1 gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="client-name">Client Name</Label>
                    <Input id="client-name" name="name" value={newClient.name} onChange={handleInputChange} placeholder="Enter client's name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="mobile-number">Mobile Number <span className="text-muted-foreground">(Optional)</span></Label>
                    <Input id="mobile-number" name="mobile" type="tel" value={newClient.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" value={newClient.address} onChange={handleInputChange} placeholder="Enter address" />
                  </div>
                  {showGst && (
                    <div className="grid gap-2">
                      <Label htmlFor="gstin">GSTIN <span className="text-muted-foreground">(Optional)</span></Label>
                      <Input id="gstin" name="gstin" value={newClient.gstin} onChange={handleInputChange} placeholder="Enter GSTIN" />
                    </div>
                  )}
                </div>
                <div className="flex justify-end mt-6">
                  <Button onClick={handleAddClient} size="lg" disabled={loading}>
                    <PlusCircle className="mr-2 h-5 w-5" /> {loading ? 'Adding...' : 'Add Client'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recently Added Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Mobile</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentlyAdded.map(client => (
                      <TableRow key={client.id}>
                        <TableCell>{client.name}</TableCell>
                        <TableCell>{client.mobile}</TableCell>
                      </TableRow>
                    ))}
                    {recentlyAdded.length === 0 && (
                      <TableRow>
                        <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                          Newly added clients will appear here.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
