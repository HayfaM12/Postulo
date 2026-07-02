"use client";
import { Download, Wallet } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";

const COMMISSIONS = [
  { name: "Amira Belhaj", program: "MSc Computer Science & AI", amount: "420 €", status: "Payé", due: "12 mai 2026" },
  { name: "Ahmed Ben Ali", program: "Médecine", amount: "360 €", status: "En attente", due: "18 mai 2026" },
  { name: "Aïcha Diallo", program: "BBA International Business", amount: "280 €", status: "Payé", due: "05 mai 2026" },
  { name: "Fatou Ndiaye", program: "Génie Mécanique", amount: "520 €", status: "En attente", due: "22 mai 2026" },
];

export default function Page() {
  return (
    <PortalShell config={AGENT_NAV} title="Commissions" sub="Mes revenus">
      <PageHead title="Commissions" desc="Suivi des commissions et demandes de virement." actions={<button className="btn btn-primary btn-sm flex items-center gap-2"><Download size={15} /> Demander un virement</button>} />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<Wallet size={20} />} tone="gold" value="1 580 €" label="Disponible" />
        <Stat icon={<Wallet size={20} />} tone="teal" value="860 €" label="En attente" />
        <Stat icon={<Wallet size={20} />} tone="blue" value="2 440 €" label="Total" />
      </div>

      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-navy mb-4">Détail des commissions</h3>
        <Table head={["Étudiant", "Programme", "Montant", "Statut", "Échéance"]}>
          {COMMISSIONS.map((item) => (
            <tr key={`${item.name}-${item.program}`} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-sm font-semibold">{item.name}</td>
              <td className="px-4 py-3 border-b border-line text-sm">{item.program}</td>
              <td className="px-4 py-3 border-b border-line text-sm">{item.amount}</td>
              <td className="px-4 py-3 border-b border-line text-sm"><StatusBadge status={item.status} /></td>
              <td className="px-4 py-3 border-b border-line text-sm">{item.due}</td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
