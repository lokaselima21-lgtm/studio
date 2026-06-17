
'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressCircleProps {
  progress: number; // 0 to 1
  totalMl: number;
  goalMl: number;
}

export function ProgressCircle({ progress, totalMl, goalMl }: ProgressCircleProps) {
  const radius = 120;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;

  return (
    <div className="relative flex items-center justify-center p-8">
      <svg className="h-[300px] w-[300px] -rotate-90" viewBox="0 0 300 300">
        {/* Background track */}
        <circle
          cx="150"
          cy="150"
          r={radius}
          stroke="hsl(var(--secondary))"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="opacity-20"
        />
        {/* Progress stroke */}
        <circle
          cx="150"
          cy="150"
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          style={{
            strokeDashoffset: isNaN(offset) ? circumference : offset,
            transition: 'stroke-dashoffset 1s ease-in-out',
          }}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-sm font-headline font-semibold text-muted-foreground uppercase tracking-widest">
          اليوم
        </span>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-6xl font-headline font-bold text-foreground">
            {totalMl >= 1000 ? (totalMl / 1000).toFixed(1) : totalMl}
          </span>
          <span className="text-xl font-headline font-medium text-primary">
            {totalMl >= 1000 ? 'لتر' : 'مل'}
          </span>
        </div>
        <div className="mt-2 text-sm text-muted-foreground font-medium flex items-center gap-2">
          <span>المستهدف: {goalMl}مل</span>
          <span className="h-1 w-1 bg-muted-foreground/30 rounded-full" />
          <span className="text-accent font-bold">{Math.round(progress * 100)}%</span>
        </div>
      </div>
    </div>
  );
}
