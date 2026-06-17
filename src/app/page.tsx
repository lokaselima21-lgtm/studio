
'use client';

import * as React from 'react';
import { ProgressCircle } from '@/components/hydration/ProgressCircle';
import { QuickAdd } from '@/components/hydration/QuickAdd';
import { AIAdvisor } from '@/components/hydration/AIAdvisor';
import { Navigation } from '@/components/Navigation';
import { getTodayTotal, getProfile, addLog } from '@/lib/storage';
import { Waves, Bell, Trophy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [total, setTotal] = React.useState(0);
  const [profile, setProfile] = React.useState(getProfile());
  const { toast } = useToast();

  React.useEffect(() => {
    setTotal(getTodayTotal());
    setProfile(getProfile());
  }, []);

  const handleAddWater = (amount: number) => {
    addLog(amount);
    const newTotal = getTodayTotal();
    setTotal(newTotal);

    if (newTotal >= profile.dailyGoalMl && total < profile.dailyGoalMl) {
      toast({
        title: "Goal Achieved! 🎉",
        description: "You've reached your hydration target for today.",
      });
    }
  };

  const progress = Math.min(total / profile.dailyGoalMl, 1);

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <header className="px-6 pt-10 pb-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
            <Waves className="h-6 w-6 text-white" />
          </div>
          <h1 className="font-headline font-bold text-2xl tracking-tight">HydroFlow</h1>
        </div>
        <div className="flex gap-2">
          <div className="w-10 h-10 glass-morphism rounded-xl flex items-center justify-center border-white/5 cursor-pointer">
            <Trophy className="h-5 w-5 text-accent" />
          </div>
          <div className="w-10 h-10 glass-morphism rounded-xl flex items-center justify-center border-white/5 cursor-pointer">
            <Bell className="h-5 w-5 text-primary" />
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 flex flex-col gap-8 mt-2 max-w-lg mx-auto w-full">
        {/* Progress Dial Section */}
        <section className="flex flex-col items-center">
          <ProgressCircle 
            progress={progress} 
            totalMl={total} 
            goalMl={profile.dailyGoalMl} 
          />
        </section>

        {/* Action Buttons */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline font-semibold text-lg px-1">Quick Hydrate</h2>
          <QuickAdd onAdd={handleAddWater} />
        </section>

        {/* AI Insight */}
        <section className="mb-6">
          <AIAdvisor />
        </section>
      </main>

      <Navigation />
    </div>
  );
}
