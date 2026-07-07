'use client';
import {
  Area, AreaChart, Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

const revenue = [
  { month: 'Jan', value: 42000 }, { month: 'Fév', value: 51000 }, { month: 'Mar', value: 48500 },
  { month: 'Avr', value: 63000 }, { month: 'Mai', value: 72000 }, { month: 'Jun', value: 84500 },
];

const sources = [
  { name: 'Facebook', value: 34, color: '#6366f1' },
  { name: 'Instagram', value: 26, color: '#a855f7' },
  { name: 'TikTok', value: 18, color: '#ec4899' },
  { name: 'Website', value: 14, color: '#22c55e' },
  { name: 'WhatsApp', value: 8, color: '#f59e0b' },
];

const funnel = [
  { stage: 'Leads', count: 1240 }, { stage: 'Qualifiés', count: 720 },
  { stage: 'Consult.', count: 430 }, { stage: 'Dossier', count: 310 },
  { stage: 'Candidat.', count: 210 }, { stage: 'Offre', count: 140 },
  { stage: 'Visa', count: 96 }, { stage: 'Inscrit', count: 74 },
];

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="font-medium">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-muted-foreground">{p.name}: <span className="text-foreground font-medium">{p.value}</span></p>
      ))}
    </div>
  );
}

export function RevenueChart() {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Revenus</CardTitle>
        <CardDescription>Chiffre d'affaires encaissé sur 6 mois (EUR)</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={revenue} margin={{ left: -20, right: 10 }}>
            <defs>
              <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
            <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="value" name="Revenu" stroke="#6366f1" strokeWidth={2.5} fill="url(#rev)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function SourcesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sources de leads</CardTitle>
        <CardDescription>Répartition des canaux d'acquisition</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={sources} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={3}>
              {sources.map((s) => <Cell key={s.name} fill={s.color} stroke="none" />)}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
          {sources.map((s) => (
            <div key={s.name} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              <span className="text-muted-foreground">{s.name}</span>
              <span className="ml-auto font-medium">{s.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function FunnelChart() {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Entonnoir des admissions</CardTitle>
        <CardDescription>Conversion du lead à l'inscription</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={funnel} margin={{ left: -20, right: 10 }}>
            <XAxis dataKey="stage" tickLine={false} axisLine={false} fontSize={11} stroke="hsl(var(--muted-foreground))" />
            <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'hsl(var(--muted) / 0.4)' }} />
            <Bar dataKey="count" name="Étudiants" radius={[6, 6, 0, 0]} fill="#a855f7" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
