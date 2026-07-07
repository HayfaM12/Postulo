'use client';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  delta?: number;
  icon: LucideIcon;
  index?: number;
  accent?: boolean;
}

export function StatCard({ label, value, delta, icon: Icon, index = 0, accent }: StatCardProps) {
  const up = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
    >
      <Card
        className={cn(
          'relative overflow-hidden p-5',
          accent && 'text-white bg-[linear-gradient(135deg,hsl(243_75%_59%),hsl(262_83%_58%))] border-transparent',
        )}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className={cn('text-sm', accent ? 'text-white/80' : 'text-muted-foreground')}>{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <div
            className={cn(
              'grid h-10 w-10 place-items-center rounded-xl',
              accent ? 'bg-white/20' : 'bg-primary/10 text-primary',
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>
        {delta !== undefined && (
          <div className={cn('mt-3 flex items-center gap-1 text-xs font-medium', accent ? 'text-white/90' : up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400')}>
            {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(delta)}% vs mois dernier
          </div>
        )}
      </Card>
    </motion.div>
  );
}
