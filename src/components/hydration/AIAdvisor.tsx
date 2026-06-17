
'use client';

import * as React from 'react';
import { Sparkles, Loader2, ThermometerSun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { hydrateGoalAdvisor, HydrationGoalAdvisorOutput } from '@/ai/flows/hydration-goal-advisor-flow';
import { getProfile } from '@/lib/storage';

export function AIAdvisor() {
  const [loading, setLoading] = React.useState(false);
  const [advice, setAdvice] = React.useState<HydrationGoalAdvisorOutput | null>(null);

  const getAdvice = async () => {
    setLoading(true);
    try {
      const profile = getProfile();
      // Mock weather data for simplicity, in production would call weather API
      const result = await hydrateGoalAdvisor({
        age: profile.age,
        gender: profile.gender,
        weightKg: profile.weight,
        activityLevel: profile.activityLevel,
        weatherTemperatureC: 28,
        weatherHumidityPercent: 45,
      });
      setAdvice(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="glass-morphism border-primary/20 overflow-hidden text-right">
      <CardContent className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-row-reverse">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-headline font-semibold text-sm text-right">مستشار الترطيب الذكي</h3>
              <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                 بناءً على طقس 28°م <ThermometerSun className="h-3 w-3" />
              </p>
            </div>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            className="text-xs h-8 border-primary/30 hover:bg-primary/10"
            disabled={loading}
            onClick={getAdvice}
          >
            {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : 'تحسين الهدف'}
          </Button>
        </div>

        {advice && (
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 animate-in fade-in slide-in-from-top-2 text-right">
            <div className="flex items-baseline justify-end gap-2 mb-2 flex-row-reverse">
              <span className="text-2xl font-headline font-bold text-primary">{advice.recommendedIntakeL}لتر</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">المستهدف الموصى به</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              "{advice.explanation}"
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
