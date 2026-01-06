'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Video, HelpCircle, Share2, MessageSquare, Mail, LifeBuoy, Bug, Lightbulb, ChevronRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

const tutorials = [
  { title: 'How to create an invoice (1-min video)', icon: Video },
  { title: 'How GST works in the app', icon: HelpCircle },
  { title: 'How to share on WhatsApp', icon: Share2 },
];

const supportContacts = [
  { method: 'WhatsApp', icon: MessageSquare },
  { method: 'Email', icon: Mail },
];

const feedbackOptions = [
    { title: 'FAQs', icon: LifeBuoy },
    { title: 'Report a Bug', icon: Bug },
    { title: 'Request a Feature', icon: Lightbulb },
];

export default function HelpPage() {
  const router = useRouter();
  
  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <header className="w-full max-w-2xl py-4 mb-8 flex items-center justify-between">
            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <div className="flex-grow text-center">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Help & Support
                </h1>
                <p className="text-muted-foreground mt-2">We're here to help you succeed.</p>
            </div>
            <div className="w-10"></div>
        </header>

      <div className="w-full max-w-2xl grid gap-8">
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
            <CardHeader>
                <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Tutorials & Guides</CardTitle>
                <CardDescription>Learn how to use the app effectively.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
                {tutorials.map((item, index) => (
                    <Button key={index} variant="ghost" className="w-full justify-start p-4 h-auto">
                        <item.icon className="h-5 w-5 mr-3 text-purple-600"/>
                        <span className="flex-grow text-left">{item.title}</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground"/>
                    </Button>
                ))}
            </CardContent>
        </Card>
        
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '150ms'}}>
            <CardHeader>
                <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Contact Support</CardTitle>
                <CardDescription>Get in touch with our team.</CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
                {supportContacts.map((item, index) => (
                     <Button key={index} size="lg" className="w-full">
                        <item.icon className="h-5 w-5 mr-3"/>
                        <span>Contact via {item.method}</span>
                    </Button>
                ))}
            </CardContent>
        </Card>

        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '300ms'}}>
            <CardHeader>
                <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Feedback & Requests</CardTitle>
                <CardDescription>Have a question or a great idea? Let us know.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
                {feedbackOptions.map((item, index) => (
                    <Button key={index} variant="ghost" className="w-full justify-start p-4 h-auto">
                        <item.icon className="h-5 w-5 mr-3 text-purple-600"/>
                        <span className="flex-grow text-left">{item.title}</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground"/>
                    </Button>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
