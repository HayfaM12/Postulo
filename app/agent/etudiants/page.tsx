"use client";
import { Plus, Search } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";

const STUDENTS = [
  { id: "ETU-2024-00111", name: "Amira Belhaj", program: "MSc Computer Science & AI", destination: "Turquie", status: "Acceptée", commission: "420 €" },
  { id: "ETU-2024-00103", name: "Ahmed Ben Ali", program: "Médecine", destination: "Russie", status: "Soumise", commission: "360 €" },
  { id: "ETU-2024-00124", name: "Aïcha Diallo", program: "BBA International Business", destination: "France", status: "Documents en attente", commission: "280 €" },
  { id: "ETU-2024-00137", name: "Fatou Ndiaye", program: "Génie Mécanique", destination: "Turquie", status: "Acceptée", commission: "520 €" },
  { id: "ETU-2024-00142", name: "Lina Bouazizi", program: "MSc Aeronautical Engineering", destination: "Italie", status: "Soumise", commission: "410 €" },
  { id: "ETU-2024-00158", name: "Yassine Trabelsi", program: "Licence Informatique", destination: "Chypre", status: "Acceptée", commission: "300 €" },
  { id: "ETU-2024-00168", name: "Nour Chebbi", program: "Médecine", destination: "Maroc", status: "Documents en attente", commission: "380 €" },
];

export default function Page() {
  return (
    <PortalShell config={AGENT_NAV} title="Mes étudiants" sub="Gestion des étudiants">
      <PageHead title="Mes étudiants" desc="Portefeuille d'étudiants suivis et leur statut." />

      <div className="panel p-5 mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-navy">Suivi des étudiants</h3>
            <p className="text-sm text-slate mt-1">Tableau de bord des dossiers et commissions.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input className="input pl-10 pr-3 py-2 w-full sm:w-72" placeholder="Rechercher..." />
            </div>
            <button className="btn btn-primary btn-sm flex items-center gap-2 justify-center">
              <Plus size={14} /> Ajouter
            </button>
          </div>
        </div>
      </div>

      <div className="panel p-6">
        <Table head={["Étudiant", "Programme", "Destination", "Statut", "Commission"]}>
          {STUDENTS.map((student) => (
            <tr key={student.id} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-sm font-semibold">
                <div className="flex items-center gap-3">
                  <Avatar name={student.name} size={28} />
                  <div>
                    <div className="text-ink">{student.name}</div>
                    <div className="text-muted text-xs">{student.id}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 border-b border-line text-sm">{student.program}</td>
              <td className="px-4 py-3 border-b border-line text-sm">{student.destination}</td>
              <td className="px-4 py-3 border-b border-line text-sm">
                <StatusBadge status={student.status} />
              </td>
              <td className="px-4 py-3 border-b border-line text-sm">{student.commission}</td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
