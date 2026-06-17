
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
      title: "Profile Updated",
      description: "Your physical metrics and hydration goal have been saved.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-6 pt-10 gap-6 max-w-lg mx-auto w-full">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-headline font-bold">Bio Profile</h1>
        <p className="text-muted-foreground">Personalize your hydration metrics</p>
      </header>

      <div className="space-y-6">
        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <User className="h-4 w-4" /> Personal Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input 
                id="name" 
                value={profile.name} 
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="bg-background/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input 
                  id="age" 
                  type="number" 
                  value={profile.age} 
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select 
                  value={profile.gender} 
                  onValueChange={(val: 'male' | 'female') => setProfile({ ...profile, gender: val })}
                >
                  <SelectTrigger className="bg-background/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-accent flex items-center gap-2">
              <Weight className="h-4 w-4" /> Physical Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-1">Weight (kg)</Label>
                <Input 
                  id="weight" 
                  type="number" 
                  value={profile.weight} 
                  onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height" className="flex items-center gap-1">Height (cm)</Label>
                <Input 
                  id="height" 
                  type="number" 
                  value={profile.height} 
                  onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                  className="bg-background/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="activity" className="flex items-center gap-1"><Activity className="h-3 w-3" /> Activity Level</Label>
              <Select 
                value={profile.activityLevel} 
                onValueChange={(val: any) => setProfile({ ...profile, activityLevel: val })}
              >
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary</SelectItem>
                  <SelectItem value="moderately active">Moderately Active</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="very active">Very Active</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-widest text-primary flex items-center gap-2">
              <Target className="h-4 w-4" /> Daily Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="goal">Target Intake (ml)</Label>
              <Input 
                id="goal" 
                type="number" 
                step="50"
                value={profile.dailyGoalMl} 
                onChange={(e) => setProfile({ ...profile, dailyGoalMl: parseInt(e.target.value) })}
                className="bg-background/50 text-xl font-headline font-bold text-primary"
              />
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full h-14 rounded-2xl font-headline font-bold text-lg shadow-[0_0_20px_hsl(var(--primary)/0.3)] transition-transform active:scale-95" 
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </div>

      <Navigation />
    </div>
  );
}
