'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { useRouter } from 'next/router';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function GstFilingPage() {
  const router = useRouter();
  const [filingPeriod, setFilingPeriod] = useState('monthly');

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <header className="w-full max-w-2xl py-4 mb-8 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div className="flex-grow text-center">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
              GST Filing
            </h1>
            <p className="text-muted-foreground mt-2">File your GST with our CA in just one click.</p>
        </div>
        <div className="w-10"></div>
      </header>
      
      <div className="w-full max-w-2xl grid gap-8">
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
                <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Select Filing Period</CardTitle>
            </CardHeader>
            <CardContent>
                <RadioGroup value={filingPeriod} onValueChange={setFilingPeriod} className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="monthly" id="monthly" className="sr-only" />
                        <Label
                            htmlFor="monthly"
                            className={`flex items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                filingPeriod === 'monthly' ? 'border-primary bg-primary/10 text-primary-foreground' : 'border-border'
                            }`}
                        >
                            <span className="font-semibold">Monthly</span>
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="quarterly" id="quarterly" className="sr-only" />
                        <Label
                            htmlFor="quarterly"
                            className={`flex items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                filingPeriod === 'quarterly' ? 'border-primary bg-primary/10 text-primary-foreground' : 'border-border'
                            }`}
                        >
                            <span className="font-semibold">Quarterly</span>
                        </Label>
                    </div>
                </RadioGroup>
            </CardContent>
        </Card>
        
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <CardHeader>
            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Chat with our CA</CardTitle>
            <CardDescription>Your GSTR-1 and GSTR-3B reports for the selected period will be generated and shared.</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            <Button size="lg" className="w-full">
              <MessageSquare className="h-5 w-5 mr-3"/>
              <span>Chat via WhatsApp</span>
            </Button>
            <Button size="lg" variant="outline" className="w-full">
              <Mail className="h-5 w-5 mr-3"/>
              <span>Share via Email</span>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white/30 dark:bg-zinc-900/30 backdrop-blur-sm animate-fade-in-up border-dashed border-2 opacity-70 rounded-xl" style={{ animationDelay: '300ms' }}>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Sparkles className="h-6 w-6 text-purple-500"/>
                    <CardTitle className="text-xl text-purple-700 dark:text-purple-400">Auto GST Filing (Coming Soon)</CardTitle>
                </div>
                <CardDescription>Our AI will automatically prepare and file your GST returns for you. This feature is under development.</CardDescription>
            </CardHeader>
        </Card>

      </div>
    </div>
  );
}
