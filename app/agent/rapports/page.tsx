"use client";
import { BarChart3, TrendingUp } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";

const MONTHLY = [
  { month: "Jan", value: 12 },
  { month: "Fév", value: 18 },
  { month: "Mar", value: 22 },
  { month: "Avr", value: 16 },
  { month: "Mai", value: 24 },
  { month: "Juin", value: 19 },
];

const DESTINATIONS = [
  { label: "Russie", value: 34 },
  { label: "Turquie", value: 28 },
  { label: "France", value: 18 },
  { label: "Maroc", value: 12 },
];

export default function Page() {
  return (
    <PortalShell config={AGENT_NAV} title="Rapports" sub="Analyse d'activité">
      <PageHead title="Rapports" desc="Dossiers par mois, performance et répartition par destination." />

      <div className="grid xl:grid-cols-[0.65fr_0.35fr] gap-5 mb-6">
        <div className="panel p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-navy">Performance 6 mois</h3>
            <p className="text-sm text-slate mt-1">Volume de dossiers traités.</p>
          </div>
          <div className="space-y-4">
            {MONTHLY.map((item) => (
              <div key={item.month}>
                <div className="flex justify-between text-sm text-slate mb-2">
                  <span>{item.month}</span>
                  <strong className="text-navy">{item.value}</strong>
                </div>
                <div className="h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${(item.value / 24) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-4">Répartition par destination</h3>
          <Table head={["Destination", "Part"]}>
            {DESTINATIONS.map((item) => (
              <tr key={item.label} className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line text-sm">{item.label}</td>
                <td className="px-4 py-3 border-b border-line text-sm">{item.value}%</td>
              </tr>
            ))}
          </Table>
        </div>
      </div>
    </PortalShell>
  );
}
