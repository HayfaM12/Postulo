import { PortalShell, PageHead } from "@/components/portal/Shell";
import { UNI_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { APPLICATIONS, UNIS } from "@/lib/data";

const summary = [
  { label: "Candidatures totales", value: APPLICATIONS.length, tone: "teal" },
  { label: "Acceptées", value: APPLICATIONS.filter((app) => app.status === "Acceptée").length, tone: "green" },
  { label: "En attente", value: APPLICATIONS.filter((app) => app.status === "Documents en attente").length, tone: "gold" },
];

const topUniversities = UNIS.slice(0, 5).map((uni) => ({
  name: uni.name,
  count: APPLICATIONS.filter((app) => app.uni === uni.name).length,
}));

export default function Page() {
  return (
    <PortalShell config={UNI_NAV} title="Statistiques" sub="Analyse de recrutement">
      <PageHead title="Statistiques" desc="Indicateurs clés du processus de recrutement universitaire." />

      <div className="grid md:grid-cols-4 gap-5 mb-6">
        {summary.map((item) => (
          <Stat key={item.label} icon={<div className="w-10 h-10 rounded-xl grid place-items-center bg-slate-100 text-navy">#</div>} tone={item.tone as any} value={String(item.value)} label={item.label} />
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5">
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-4">Candidatures par programme</h3>
          <Table head={["Programme", "Nombre"]}>
           
              <tr className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">MSc Computer Science & AI</td>
                <td className="px-4 py-3 border-b border-line text-slate text-sm">6</td>
              </tr>
              <tr className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">BBA International Business</td>
                <td className="px-4 py-3 border-b border-line text-slate text-sm">8</td>
              </tr>
            
          </Table>
        </div>

        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-4">Origine des candidatures</h3>
          <div className="space-y-4">
            {[
              { label: "Tunisie → Russie", value: 34 },
              { label: "Tunisie → Turquie", value: 26 },
              { label: "Tunisie → France", value: 14 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm text-slate mb-2"><span>{item.label}</span><span className="font-semibold text-navy">{item.value}%</span></div>
                <div className="h-3 rounded-full bg-[#EEF2F7] overflow-hidden"><div className="h-full rounded-full bg-teal" style={{ width: `${item.value}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
