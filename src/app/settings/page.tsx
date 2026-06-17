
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
      title: "تم مسح البيانات",
      description: "تمت إزالة جميع سجلات الترطيب محلياً.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-6 pt-10 gap-6 max-w-lg mx-auto w-full">
      <header className="flex flex-col gap-1 text-right">
        <h1 className="text-3xl font-headline font-bold">الإعدادات</h1>
        <p className="text-muted-foreground">أدِر تجربتك في التطبيق</p>
      </header>

      <div className="space-y-6 text-right">
        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <Bell className="h-4 w-4" /> التذكيرات
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 text-right flex-1">
                <Label className="text-base font-semibold">تفعيل الإشعارات</Label>
                <p className="text-xs text-muted-foreground">تنبيهات دورية لشرب الماء</p>
              </div>
              <Switch checked={reminders} onCheckedChange={setReminders} />
            </div>

            <div className="flex items-center justify-between gap-4 opacity-80">
              <div className="space-y-0.5 text-right flex-1">
                <Label className="text-base font-semibold flex items-center gap-2">
                   وضع السكون أثناء النوم <Moon className="h-4 w-4 text-accent" />
                </Label>
                <p className="text-xs text-muted-foreground">إيقاف التنبيهات تلقائياً بين 10 م - 7 ص</p>
              </div>
              <Switch checked={silentMode} onCheckedChange={setSilentMode} />
            </div>

            <div className="pt-4 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="font-headline font-semibold">08:00 صباحاً</span>
                <span className="text-muted-foreground flex items-center gap-2">وقت البدء <Clock className="h-4 w-4" /></span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-headline font-semibold">10:00 مساءً</span>
                <span className="text-muted-foreground flex items-center gap-2">وقت الانتهاء <Clock className="h-4 w-4" /></span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-headline font-semibold">كل ساعتين</span>
                <span className="text-muted-foreground flex items-center gap-2">الفاصل الزمني <Sliders className="h-4 w-4" /></span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-destructive flex items-center gap-2">
              <Trash2 className="h-4 w-4" /> إدارة البيانات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full border-destructive/20 text-destructive hover:bg-destructive/10">
                  مسح جميع سجلات الترطيب
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="glass-morphism border-white/10 text-right">
                <AlertDialogHeader>
                  <AlertDialogTitle>هل أنت متأكد تماماً؟</AlertDialogTitle>
                  <AlertDialogDescription>
                    لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف سجل الترطيب الخاص بك نهائياً من هذا الجهاز.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex-row-reverse gap-2">
                  <AlertDialogCancel>إلغاء</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearData} className="bg-destructive text-destructive-foreground">حذف البيانات</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        <footer className="text-center py-4">
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-headline">هايدرو فلو v1.0.0</p>
          <p className="text-[8px] text-muted-foreground/60 mt-1">صنع بكل دقة وعناية</p>
        </footer>
      </div>

      <Navigation />
    </div>
  );
}
