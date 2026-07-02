"use client";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";

const DOCUMENTS = [
  { name: "Contrat d'agence", date: "04 juin 2026", status: "Payé" },
  { name: "Mandat de recherche", date: "29 mai 2026", status: "Validé" },
  { name: "Autorisation université", date: "22 mai 2026", status: "En attente" },
  { name: "Offre de paiement", date: "15 mai 2026", status: "Validé" },
];

export default function Page() {
  return (
    <PortalShell config={AGENT_NAV} title="Documents" sub="Documents partenaire">
      <PageHead title="Documents" desc="Contrats, justificatifs et dossiers partagés avec Educa Conseil." />

      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-navy mb-4">Documents partagés</h3>
        <Table head={["Document", "Date", "Statut"]}>
          {DOCUMENTS.map((doc) => (
            <tr key={doc.name} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-sm font-semibold">{doc.name}</td>
              <td className="px-4 py-3 border-b border-line text-sm text-slate">{doc.date}</td>
              <td className="px-4 py-3 border-b border-line text-sm"><StatusBadge status={doc.status} /></td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
