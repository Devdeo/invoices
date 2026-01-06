'use client';
import { useRouter } from 'next/router';
import { Card, CardContent } from '@/components/ui/card';
import { Building, FileText, Percent, User, Palette, ChevronRight, ArrowLeft, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const settingsOptions = [
  {
    title: 'Business Settings',
    description: 'Update your business profile and branding.',
    icon: Building,
    path: '/settings/business',
  },
  {
    title: 'Invoice Settings',
    description: 'Customize your invoices and payment terms.',
    icon: FileText,
    path: '/settings/invoice',
  },
  {
    title: 'GST Settings',
    description: 'Manage your GST details and rates.',
    icon: Percent,
    path: '/settings/gst',
  },
  {
    title: 'User & Security',
    description: 'Manage your account and security settings.',
    icon: User,
    path: '/settings/security',
  },
  {
    title: 'Manage Subscriptions',
    description: 'Upgrade your plan or manage your subscription.',
    icon: CreditCard,
    path: '/pricing',
  },
  {
    title: 'Theme',
    description: 'Adjust the look and feel of the application.',
    icon: Palette,
    path: '/settings/theme',
  },
];

export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <header className="w-full max-w-2xl py-4 mb-8 flex items-center justify-between">
            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <div className="text-center flex-grow">
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                  Settings
              </h1>
              <p className="text-muted-foreground mt-2">Once set, forget</p>
            </div>
            <div className="w-10"></div>
        </header>

      <div className="w-full max-w-2xl grid gap-4">
        {settingsOptions.map((option, index) => (
             <Card 
                key={option.title}
                onClick={() => router.push(option.path)}
                className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white/70 dark:hover:bg-zinc-900/70 transition-all cursor-pointer rounded-xl shadow-lg animate-fade-in-up"
                style={{animationDelay: `${index * 100}ms`}}
            >
                <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <option.icon className="h-6 w-6 text-primary"/>
                        <div>
                            <h3 className="text-lg font-semibold">{option.title}</h3>
                            <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
