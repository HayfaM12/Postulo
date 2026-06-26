import { PortalShell, PageHead } from "@/components/portal/Shell";
import { UNI_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";

const VALIDATIONS = [
  { id: "EC-2028", candidate: "Aïcha Diallo", program: "MSc Aeronautical Engineering", uni: "Politecnico di Milano", missing: "Certificat de langue", status: "Manquant", score: 72 },
  { id: "EC-2041", candidate: "Ahmed Ben Ali", program: "MSc Computer Science & AI", uni: "South Mediterranean University", missing: "Photo d'identité", status: "À examiner", score: 85 },
  { id: "EC-2039", candidate: "Fatou Ndiaye", program: "BBA International Business", uni: "South Mediterranean University", missing: "Justificatif de fonds", status: "Soumise", score: 88 },
];

export default function Page() {
  return (
    <PortalShell config={UNI_NAV} title="Validation dossiers" sub="Examen de candidature">
      <PageHead title="Validation dossiers" desc="Vérification des pièces et décisions d'admission." />

      <div className="mb-5">
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-navy mb-2">Dossiers à traiter</h3>
          <p className="text-sm text-muted">Consultez le statut des pièces requises et les recommandations.</p>
        </div>
      </div>

      <div className="panel p-0 overflow-hidden">
        <Table head={["Réf", "Candidat", "Programme", "État dossier", "Action"]}>
          {VALIDATIONS.map((item) => (
            <tr key={item.id} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{item.id}</td>
              <td className="px-4 py-3 border-b border-line text-sm text-ink font-semibold flex items-center gap-3"><Avatar name={item.candidate} size={28} />{item.candidate}</td>
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{item.program}</td>
              <td className="px-4 py-3 border-b border-line text-sm"><StatusBadge status={item.status} /></td>
              <td className="px-4 py-3 border-b border-line text-sm font-semibold text-teal cursor-pointer">Voir dossier</td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
