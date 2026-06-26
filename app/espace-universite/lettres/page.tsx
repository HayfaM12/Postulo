import { Download } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { UNI_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { APPLICATIONS } from "@/lib/data";

const LETTERS = APPLICATIONS.map((app, index) => ({
  ...app,
  candidate: ["Yassine Trabelsi", "Amira Belhaj", "Nour Chebbi"][index % 3],
  letter: app.status === "Acceptée" ? "Prête" : "En attente",
}));

export default function Page() {
  return (
    <PortalShell config={UNI_NAV} title="Lettres d'admission" sub="Documents émis">
      <PageHead title="Lettres d'admission" desc="Suivi des lettres émises et téléchargement des PDF." />

      <div className="panel p-0 overflow-hidden">
        <Table head={["Réf", "Candidat", "Programme", "Statut", "Lettre", "Action"]}>
          {LETTERS.map((item) => (
            <tr key={item.id} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{item.id}</td>
              <td className="px-4 py-3 border-b border-line text-sm text-ink font-semibold flex items-center gap-3"><Avatar name={item.candidate} size={28}/>{item.candidate}</td>
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{item.prog}</td>
              <td className="px-4 py-3 border-b border-line"><StatusBadge status={item.status} /></td>
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{item.letter}</td>
              <td className="px-4 py-3 border-b border-line"><button className="btn btn-ghost btn-sm inline-flex items-center gap-2"><Download size={14}/>Télécharger</button></td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
