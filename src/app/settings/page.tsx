
'use client';

import * as React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Bell, Clock, Moon, Sliders, Trash2 } from 'lucide-react';
import { clearLogs } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function SettingsPage() {
  const { toast } = useToast();
  const [reminders, setReminders] = React.useState(true);
  const [silentMode, setSilentMode] = React.useState(true);

  const handleClearData = () => {
    clearLogs();
    toast({
      title: "Data Cleared",
      description: "All hydration logs have been removed locally.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-6 pt-10 gap-6 max-w-lg mx-auto w-full">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-headline font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your app experience</p>
      </header>

      <div className="space-y-6">
        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <Bell className="h-4 w-4" /> Reminders
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold">Enable Notifications</Label>
                <p className="text-xs text-muted-foreground">Periodic alerts to drink water</p>
              </div>
              <Switch checked={reminders} onCheckedChange={setReminders} />
            </div>

            <div className="flex items-center justify-between opacity-80">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold flex items-center gap-2"><Moon className="h-4 w-4 text-accent" /> Silent during sleep</Label>
                <p className="text-xs text-muted-foreground">Automatically pause between 10PM - 7AM</p>
              </div>
              <Switch checked={silentMode} onCheckedChange={setSilentMode} />
            </div>

            <div className="pt-4 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" /> Start Time</span>
                <span className="font-headline font-semibold">08:00 AM</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" /> End Time</span>
                <span className="font-headline font-semibold">10:00 PM</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Sliders className="h-4 w-4" /> Interval</span>
                <span className="font-headline font-semibold">Every 2 Hours</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-destructive flex items-center gap-2">
              <Trash2 className="h-4 w-4" /> Data Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full border-destructive/20 text-destructive hover:bg-destructive/10">
                  Clear All Hydration Logs
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="glass-morphism border-white/10">
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your hydration history for this device.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearData} className="bg-destructive text-destructive-foreground">Delete Data</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        <footer className="text-center py-4">
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-headline">HydroFlow v1.0.0</p>
          <p className="text-[8px] text-muted-foreground/60 mt-1">Made with Precision & Care</p>
        </footer>
      </div>

      <Navigation />
    </div>
  );
}
