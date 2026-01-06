'use client';
import { useTheme } from 'next-themes';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sun, Moon, Laptop, ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';

export default function ThemeSettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <header className="py-4 mb-8 text-center w-full max-w-2xl relative">
            <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" onClick={() => router.push('/settings')}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                Theme
            </h1>
        </header>
        <div className="w-full max-w-2xl">
            <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Appearance</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={theme} onValueChange={setTheme} className="grid gap-4">
                  <Label
                    htmlFor="light"
                    className="flex items-center justify-between p-4 rounded-lg border bg-background/50 cursor-pointer hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <Sun className="h-5 w-5" />
                      <span>Light</span>
                    </div>
                    <RadioGroupItem value="light" id="light" />
                  </Label>
                  <Label
                    htmlFor="dark"
                    className="flex items-center justify-between p-4 rounded-lg border bg-background/50 cursor-pointer hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <Moon className="h-5 w-5" />
                      <span>Dark</span>
                    </div>
                    <RadioGroupItem value="dark" id="dark" />
                  </Label>
                  <Label
                    htmlFor="system"
                    className="flex items-center justify-between p-4 rounded-lg border bg-background/50 cursor-pointer hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <Laptop className="h-5 w-5" />
                      <span>System</span>
                    </div>
                    <RadioGroupItem value="system" id="system" />
                  </Label>
                </RadioGroup>
              </CardContent>
            </Card>
        </div>
    </div>
  );
}
