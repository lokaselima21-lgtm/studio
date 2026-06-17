
'use client';

import * as React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { getProfile, saveProfile, UserProfile } from '@/lib/storage';
import { User, Weight, Ruler, Activity, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const [profile, setProfile] = React.useState<UserProfile>(getProfile());
  const { toast } = useToast();

  const handleSave = () => {
    saveProfile(profile);
    toast({
      title: "تم تحديث الملف الشخصي",
      description: "تم حفظ بياناتك وهدف الترطيب الخاص بك بنجاح.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-6 pt-10 gap-6 max-w-lg mx-auto w-full">
      <header className="flex flex-col gap-1 text-right">
        <h1 className="text-3xl font-headline font-bold">الملف الحيوي</h1>
        <p className="text-muted-foreground">خصص مقاييس الترطيب الخاصة بك</p>
      </header>

      <div className="space-y-6 text-right">
        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <User className="h-4 w-4" /> التفاصيل الشخصية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم العرض</Label>
              <Input 
                id="name" 
                value={profile.name} 
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="bg-background/50 text-right"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">العمر</Label>
                <Input 
                  id="age" 
                  type="number" 
                  value={profile.age} 
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                  className="bg-background/50 text-right"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">الجنس</Label>
                <Select 
                  value={profile.gender} 
                  onValueChange={(val: 'male' | 'female') => setProfile({ ...profile, gender: val })}
                >
                  <SelectTrigger className="bg-background/50 text-right">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">ذكر</SelectItem>
                    <SelectItem value="female">أنثى</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-accent flex items-center gap-2">
              <Weight className="h-4 w-4" /> المقاييس البدنية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-1">الوزن (كجم)</Label>
                <Input 
                  id="weight" 
                  type="number" 
                  value={profile.weight} 
                  onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                  className="bg-background/50 text-right"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height" className="flex items-center gap-1">الطول (سم)</Label>
                <Input 
                  id="height" 
                  type="number" 
                  value={profile.height} 
                  onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                  className="bg-background/50 text-right"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="activity" className="flex items-center gap-1"><Activity className="h-3 w-3" /> مستوى النشاط</Label>
              <Select 
                value={profile.activityLevel} 
                onValueChange={(val: any) => setProfile({ ...profile, activityLevel: val })}
              >
                <SelectTrigger className="bg-background/50 text-right">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">خامل</SelectItem>
                  <SelectItem value="moderately active">نشيط متوسط</SelectItem>
                  <SelectItem value="active">نشيط</SelectItem>
                  <SelectItem value="very active">نشيط جداً</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <Target className="h-4 w-4" /> الهدف اليومي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="goal">المستهدف (مل)</Label>
              <Input 
                id="goal" 
                type="number" 
                step="50"
                value={profile.dailyGoalMl} 
                onChange={(e) => setProfile({ ...profile, dailyGoalMl: parseInt(e.target.value) })}
                className="bg-background/50 text-xl font-headline font-bold text-primary text-right"
              />
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full h-14 rounded-2xl font-headline font-bold text-lg shadow-[0_0_20px_hsl(var(--primary)/0.3)] transition-transform active:scale-95" 
          onClick={handleSave}
        >
          حفظ التغييرات
        </Button>
      </div>

      <Navigation />
    </div>
  );
}
