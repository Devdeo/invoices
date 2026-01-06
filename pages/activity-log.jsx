'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

export default function ActivityLogPage() {
  const router = useRouter();
  const [logEntries, setLogEntries] = useState([]);

  useEffect(() => {
    // Generate timestamps on the client-side to avoid hydration mismatch
    setLogEntries([
        {
            timestamp: new Date().toLocaleString(),
            employee: 'John Doe',
            action: 'Created Invoice',
            details: '#INV-00123',
        },
        {
            timestamp: new Date(Date.now() - 3600000).toLocaleString(),
            employee: 'Jane Smith',
            action: 'Updated Inventory',
            details: 'Product: Sample Product',
        }
    ]);
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
           <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Activity Log
                </CardTitle>
                <div className="w-10"></div>
            </div>
        </CardHeader>
        <CardContent>
            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logEntries.map((log, index) => (
                    <TableRow key={index}>
                      <TableCell>{log.timestamp}</TableCell>
                      <TableCell>{log.employee}</TableCell>
                      <TableCell>{log.action}</TableCell>
                      <TableCell>{log.details}</TableCell>
                    </TableRow>
                  ))}
                   {logEntries.length === 0 && (
                     <TableRow>
                        <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                            Employee activities will appear here once they are recorded.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
