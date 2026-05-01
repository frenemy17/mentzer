'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Hexagon, Trophy, Dumbbell, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const navItems = [
  { name: 'Log Workout', href: '/', icon: Hexagon },
  { name: 'Progress', href: '/progress', icon: Trophy },
  { name: 'Exercises', href: '/exercises', icon: Dumbbell },
  { name: 'AI Coach', href: '/ai', icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();
  const [status, setStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');

  useEffect(() => {
    // Basic status simulation or eventually check supabase connection
    const timer = setTimeout(() => setStatus('connected'), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-[var(--surface)] border-r border-[var(--border)] py-6 flex flex-col z-50 transition-all duration-300 md:w-[220px] w-16">
      <div className="px-5 mb-7 border-b border-[var(--border)] pb-7">
        <div className="font-display text-4xl text-[var(--accent)] tracking-widest leading-none hidden md:block">IRON</div>
        <div className="font-display text-2xl text-[var(--accent)] tracking-widest leading-none md:hidden block text-center">I</div>
        <div className="text-[10px] text-[var(--muted)] tracking-[0.15em] mt-1 uppercase hidden md:block">lift tracker</div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-5 py-3 text-xs uppercase tracking-wider transition-all duration-150 border-l-2",
                isActive 
                  ? "text-[var(--accent)] border-[var(--accent)] bg-[rgba(232,255,71,0.04)]" 
                  : "text-[var(--muted)] border-transparent hover:text-[var(--text)] hover:bg-[var(--surface2)]"
              )}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-5 py-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-1.5 h-1.5 rounded-full",
            status === 'connected' ? "bg-[var(--success)]" : status === 'error' ? "bg-[var(--danger)]" : "bg-[var(--muted)]"
          )} />
          <span className="text-[11px] text-[var(--muted)] hidden md:inline truncate">{status}</span>
        </div>
      </div>
    </aside>
  );
}
