import { PortalShell, PageHead } from "@/components/portal/Shell";
import { UNI_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { APPLICATIONS, ENROLLED } from "@/lib/data";

const CANDIDATES = ["Yassine Trabelsi", "Amira Belhaj", "Nour Chebbi"];

export default function Page() {
  const total = APPLICATIONS.length;
  const pending = APPLICATIONS.filter((app) => app.status !== "Acceptée").length;
  const accepted = APPLICATIONS.filter((app) => app.status === "Acceptée").length;
  const enrolled = ENROLLED.length;

  return (
    <PortalShell config={UNI_NAV} title="Tableau de bord" sub="Espace université">
      <PageHead title="Tableau de bord" desc="Suivi des candidatures et performance de recrutement." />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<Avatar name="C" size={20} />} tone="teal" value={String(total)} label="Candidatures reçues" />
        <Stat icon={<Avatar name="P" size={20} />} tone="gold" value={String(pending)} label="À examiner" />
        <Stat icon={<Avatar name="A" size={20} />} tone="green" value={String(accepted)} label="Admissions" />
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-semibold text-navy">Candidatures récentes</h3>
              <p className="text-sm text-muted">Dernières sollicitations pour votre université.</p>
            </div>
          </div>
          <Table head={["Réf", "Programme", "Statut", "Action"]}>
            {APPLICATIONS.map((app, index) => (
              <tr key={app.id} className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line text-slate text-sm">{app.id}</td>
                <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">{app.prog}</td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={app.status} /></td>
                <td className="px-4 py-3 border-b border-line text-sm text-teal font-semibold">Examiner</td>
              </tr>
            ))}
          </Table>
        </div>

        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-4">Pipeline de traitement</h3>
          <div className="space-y-4">
            {[
              { label: "Soumise", value: APPLICATIONS.filter((app) => app.status === "Soumise").length },
              { label: "Documents en attente", value: APPLICATIONS.filter((app) => app.status === "Documents en attente").length },
              { label: "Acceptée", value: accepted },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-sm text-slate">
                  <span>{item.label}</span>
                  <span className="font-semibold text-navy">{item.value}</span>
                </div>
                <div className="h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${Math.min(100, item.value * 20)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <h4 className="text-base font-semibold text-navy mb-3">Nouveaux candidats</h4>
            <div className="space-y-3">
              {APPLICATIONS.map((app, index) => (
                <div key={app.id} className="flex items-center gap-3 p-3 rounded-2xl border border-line hover:bg-surface">
                  <Avatar name={CANDIDATES[index % CANDIDATES.length]} size={40} />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{CANDIDATES[index % CANDIDATES.length]}</p>
                    <p className="text-xs text-muted">{app.prog}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
