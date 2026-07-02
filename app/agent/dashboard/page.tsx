"use client";
import { Award, BarChart3, FileText, Wallet } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { APPLICATIONS, LEADS } from "@/lib/data";

const STATUS_ITEMS = [
  { label: "Acceptée", key: "Acceptée" },
  { label: "Soumise", key: "Soumise" },
  { label: "Documents en attente", key: "Documents en attente" },
] as const;

export default function Page() {
  const totalLeads = LEADS.length;
  const dossiers = APPLICATIONS.length;
  const admissions = APPLICATIONS.filter((app) => app.status === "Acceptée").length;

  return (
    <PortalShell config={AGENT_NAV} title="Tableau de bord" sub="Espace agent partenaire">
      <PageHead title="Tableau de bord" desc="Performance, suivi des étudiants et commissions." />

      <div className="grid md:grid-cols-4 gap-5 mb-6">
        <Stat icon={<FileText size={20} />} tone="teal" value={String(totalLeads)} label="Leads reçus" />
        <Stat icon={<BarChart3 size={20} />} tone="blue" value={String(dossiers)} label="Dossiers actifs" />
        <Stat icon={<Award size={20} />} tone="green" value={String(admissions)} label="Admissions" />
        <Stat icon={<Wallet size={20} />} tone="gold" value="12 840 €" label="Commissions attendues" />
      </div>

      <div className="grid xl:grid-cols-[0.65fr_0.35fr] gap-5 mb-6">
        <div className="panel p-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-navy">Graphe performance 6 mois</h3>
            <p className="text-sm text-slate mt-1">Volume de dossiers par mois sur le dernier semestre.</p>
          </div>

          <div className="space-y-4">
            {[
              { month: "Jan", value: 12 },
              { month: "Fév", value: 18 },
              { month: "Mar", value: 22 },
              { month: "Avr", value: 16 },
              { month: "Mai", value: 24 },
              { month: "Juin", value: 19 },
            ].map((item) => (
              <div key={item.month}>
                <div className="flex justify-between text-sm text-slate mb-2">
                  <span>{item.month}</span>
                  <strong className="text-navy">{item.value}</strong>
                </div>
                <div className="h-3 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${(item.value / 24) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-4">Répartition par statut</h3>
          <div className="space-y-3">
            {STATUS_ITEMS.map((item) => (
              <div key={item.label} className="flex justify-between items-center text-sm text-slate">
                <span>{item.label}</span>
                <span className="font-semibold text-navy">
                  {APPLICATIONS.filter((app) => app.status === item.key).length}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
