"use client";
import { Upload, FileText, Plus, CheckCircle2 } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { StatusBadge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";

const DOCUMENTS = [
  { name: "Passeport.pdf", status: "Validé", date: "12/05/2025" },
  { name: "Diplôme Licence.pdf", status: "Validé", date: "18/02/2025" },
  { name: "Relevés notes.pdf", status: "En vérification", date: "10/05/2025" },
  { name: "Lettre motivation.pdf", status: "Manquant", date: "—" },
];

export default function Page() {
  const validCount = DOCUMENTS.filter((doc) => doc.status === "Validé").length;
  const missingCount = DOCUMENTS.filter((doc) => doc.status === "Manquant").length;

  return (
    <PortalShell config={STUDENT_NAV} title="Documents" sub="Gestion documentaire (GED)">
      <PageHead title="Documents" desc="Centralisation des pièces réutilisées pour toutes les candidatures." actions={<button className="btn btn-primary btn-sm"><Plus size={15}/> Ajouter un document</button>} />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<Upload size={20}/>} tone="teal" value="Téléversement" label="Nouveau document"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone="green" value={`${validCount}`} label="Validés"/>
        <Stat icon={<FileText size={20}/>} tone="gold" value={`${missingCount}`} label="Manquants"/>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-navy">Ma bibliothèque documentaire</h3>
              <p className="text-sm text-muted">Documents partagés entre toutes vos candidatures.</p>
            </div>
            <span className="badge bg-[#E7EDF4] text-navy">{DOCUMENTS.length} fichiers</span>
          </div>
          <Table head={["Document","Date","Statut"]}>
            {DOCUMENTS.map((doc) => (
              <tr key={doc.name} className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line font-semibold text-ink">{doc.name}</td>
                <td className="px-4 py-3 border-b border-line text-slate">{doc.date}</td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={doc.status} /></td>
              </tr>
            ))}
          </Table>
        </div>

        <div className="card p-6 bg-surface space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal/10 text-teal grid place-items-center"><Upload size={20}/></div>
            <div>
              <p className="text-sm font-semibold text-navy">Téléversement rapide</p>
              <p className="text-sm text-muted">Glissez vos fichiers ou choisissez-les depuis votre ordinateur.</p>
            </div>
          </div>
          <div className="rounded-[18px] border border-dashed border-line p-6 text-center text-slate">
            <p className="text-sm mb-3">Déposez vos documents ici</p>
            <button className="btn btn-ghost btn-sm"><Upload size={14}/> Parcourir</button>
          </div>
          <div className="rounded-[18px] border border-line p-4 bg-white">
            <p className="text-sm font-semibold text-navy">Avancez plus vite</p>
            <p className="text-xs text-muted mt-1">Les documents validés sont partagés avec toutes vos candidatures.</p>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
