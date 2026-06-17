
'use client';

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface QuickAddProps {
  onAdd: (amount: number) => void;
}

export function QuickAdd({ onAdd }: QuickAddProps) {
  const commonAmounts = [
    { label: '100ml', value: 100 },
    { label: '250ml', value: 250 },
    { label: '500ml', value: 500 },
    { label: '1L', value: 1000 },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 w-full">
      {commonAmounts.map((amt) => (
        <Button
          key={amt.label}
          variant="secondary"
          className="h-20 flex flex-col gap-1 items-center justify-center rounded-2xl glass-morphism hover:bg-primary/20 transition-all border-white/5 active:scale-95"
          onClick={() => onAdd(amt.value)}
        >
          <span className="text-lg font-headline font-bold text-primary">{amt.label}</span>
          <Plus className="h-4 w-4 text-accent" />
        </Button>
      ))}
    </div>
  );
}
