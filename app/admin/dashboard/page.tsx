"use client";
import Link from "next/link";
import { Users, FileText, Award, Wallet, Download, Filter, GraduationCap, TrendingUp, Sparkles, CircleCheck,
   Clock } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Avatar } from "@/components/ui/Avatar";
import { LEADS } from "@/lib/data";
import { motion } from 'framer-motion';
import { StatCard } from '@/components/ui/stat-card';
import { RevenueChart, SourcesChart, FunnelChart } from '@/components/ui/charts';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/portal/badge';

const activities = [
  { who: 'Nour Hamdi', what: 'a reçu une offre de Sorbonne Université', time: 'il y a 12 min', tone: 'success' as const },
  { who: 'Karim Jebali', what: 'dossier de visa soumis au consulat', time: 'il y a 40 min', tone: 'primary' as const },
  { who: 'Ines Gharbi', what: 'consultation planifiée pour demain 14h', time: 'il y a 1 h', tone: 'default' as const },
  { who: 'Système IA', what: 'a qualifié 8 nouveaux leads Facebook', time: 'il y a 2 h', tone: 'warning' as const },
];

const insights = [
  { title: '3 étudiants à risque', body: 'Documents manquants depuis +7 jours. Relance recommandée.', tone: 'danger' as const },
  { title: 'Pic de conversion', body: 'Les leads WhatsApp convertissent 2,3× mieux ce mois-ci.', tone: 'success' as const },
  { title: 'Deadline approche', body: '12 candidatures Master arrivent à échéance sous 10 jours.', tone: 'warning' as const },
];

export default function AdminDashboard() {
  const funnel: [string,number,number,string][] = [["Leads",1284,100,"#0E9F8E"],["Qualifiés",642,50,"#1C8C7E"],["Dossiers",312,24,"#1E4870"],["Admissions",187,15,"#2B9C6E"],["Inscrits",142,11,"#E2A33B"]];
  return (
    <PortalShell config={ADMIN_NAV} title="Dashboard global" sub="CRM Administration">
     
      <DashboardPage/>
      </PortalShell>
      
    
  );
}

 function DashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight">Tableau de bord exécutif</h1>
        <p className="text-sm text-muted-foreground">Vue d'ensemble en temps réel — EDUCA CONSEIL</p>
      </motion.div>

      {/* KPI grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenus (mois)" value="84 500 €" delta={17} icon={Wallet} index={0} accent />
        <StatCard label="Étudiants actifs" value="342" delta={8} icon={Users} index={1} />
        <StatCard label="Nouveaux leads" value="1 240" delta={12} icon={Filter} index={2} />
        <StatCard label="Taux de conversion" value="5,9 %" delta={-2} icon={TrendingUp} index={3} />
        <StatCard label="Candidatures" value="210" delta={6} icon={GraduationCap} index={4} />
        <StatCard label="Universités partenaires" value="48" delta={4} icon={GraduationCap} index={5} />
        <StatCard label="Dossiers finalisés" value="74" delta={9} icon={CircleCheck} index={6} />
        <StatCard label="Tâches en attente" value="23" delta={-5} icon={Clock} index={7} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RevenueChart />
        <SourcesChart />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <FunnelChart />
      </div>

      {/* Activity + AI insights */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activités récentes</CardTitle>
            <CardDescription>Derniers événements du pipeline</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border bg-secondary/30 p-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/12 text-xs font-semibold text-primary">
                  {a.who.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 text-sm">
                  <span className="font-medium">{a.who}</span>{' '}
                  <span className="text-muted-foreground">{a.what}</span>
                </div>
                <Badge tone={a.tone}>{a.time}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> Insights IA
            </CardTitle>
            <CardDescription>Recommandations générées automatiquement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((ins, i) => (
              <div key={i} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{ins.title}</p>
                  <Badge tone={ins.tone}>IA</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{ins.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
