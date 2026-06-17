
'use client';

import * as React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { getLogs, getProfile } from '@/lib/storage';
import { summarizeHydrationProgress, HydrationProgressSummarizerOutput } from '@/ai/flows/hydration-progress-summarizer-flow';
import { Loader2, TrendingUp, Calendar, CheckCircle2 } from 'lucide-react';

export default function AnalyticsPage() {
  const [loading, setLoading] = React.useState(false);
  const [summary, setSummary] = React.useState<HydrationProgressSummarizerOutput | null>(null);

  const logs = getLogs();
  const profile = getProfile();

  // Simple aggregation for last 7 days
  const last7DaysData = React.useMemo(() => {
    const data = [];
    const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayStart = new Date(date.setHours(0, 0, 0, 0)).getTime();
      const dayEnd = dayStart + 86400000;
      
      const total = logs
        .filter(l => l.timestamp >= dayStart && l.timestamp < dayEnd)
        .reduce((s, l) => s + l.amount, 0);
      
      data.push({
        name: days[date.getDay()],
        value: total,
      });
    }
    return data;
  }, [logs]);

  const avgIntake = last7DaysData.reduce((s, d) => s + d.value, 0) / 7;
  const goalDays = last7DaysData.filter(d => d.value >= profile.dailyGoalMl).length;

  const generateAISummary = async () => {
    setLoading(true);
    try {
      const result = await summarizeHydrationProgress({
        period: 'weekly',
        totalDays: 7,
        goalAchievedDays: goalDays,
        averageIntakeMl: Math.round(avgIntake),
        dailyGoalsMl: profile.dailyGoalMl,
        userName: profile.name,
      });
      setSummary(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    generateAISummary();
  }, []);

  return (
    <div className="flex flex-col min-h-screen pb-24 px-6 pt-10 gap-6 max-w-lg mx-auto w-full">
      <header className="flex flex-col gap-1 text-right">
        <h1 className="text-3xl font-headline font-bold">الرؤى والتحليلات</h1>
        <p className="text-muted-foreground">تتبع تقدمك على المدى الطويل</p>
      </header>

      {/* Main Chart */}
      <Card className="glass-morphism border-white/5">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="h-4 w-4" /> الأداء الأسبوعي
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7DaysData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                fontSize={10} 
                stroke="hsl(var(--muted-foreground))"
              />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="glass-morphism p-2 rounded-lg border-primary/20">
                        <p className="text-xs font-headline font-semibold">{payload[0].value} مل</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar 
                dataKey="value" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="glass-morphism border-white/5">
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">متوسط يومي</span>
            <span className="text-xl font-headline font-bold text-primary">{Math.round(avgIntake)} مل</span>
          </CardContent>
        </Card>
        <Card className="glass-morphism border-white/5">
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">تحقيق الهدف</span>
            <div className="flex items-center gap-1">
              <span className="text-xl font-headline font-bold text-accent">{goalDays}</span>
              <span className="text-xs text-muted-foreground">/ 7 أيام</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Summary Section */}
      <Card className="glass-morphism border-accent/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-md font-headline font-semibold flex items-center gap-2">
            <Calendar className="h-5 w-5 text-accent" /> تقرير التقدم بالذكاء الاصطناعي
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">جاري تحليل عاداتك...</p>
            </div>
          ) : summary ? (
            <div className="flex flex-col gap-4 animate-in fade-in zoom-in-95 text-right">
              <p className="text-sm text-muted-foreground leading-relaxed">{summary.summary}</p>
              
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-accent">أهم الإنجازات</h4>
                {summary.achievementHighlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-accent/10 border border-accent/20 rounded-xl">
                <p className="text-xs italic text-accent font-medium leading-relaxed">
                  "{summary.encouragement}"
                </p>
              </div>
            </div>
          ) : (
             <p className="text-sm text-muted-foreground text-center py-4">لا يوجد تحليل متاح بعد.</p>
          )}
        </CardContent>
      </Card>

      <Navigation />
    </div>
  );
}
