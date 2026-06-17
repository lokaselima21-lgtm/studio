
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Droplets, BarChart3, User, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'الرئيسية', icon: Droplets },
    { href: '/analytics', label: 'الإحصائيات', icon: BarChart3 },
    { href: '/profile', label: 'الملف الشخصي', icon: User },
    { href: '/settings', label: 'الإعدادات', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-morphism border-t border-white/10 px-6 py-3 flex justify-between items-center pb-safe">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors duration-200",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("h-6 w-6", isActive && "fill-primary/20")} />
            <span className="text-[10px] font-medium font-headline uppercase tracking-wider">
              {item.label}
            </span>
            {isActive && <div className="absolute -top-3 h-1 w-8 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))]" />}
          </Link>
        );
      })}
    </nav>
  );
}
