"use client";
import { CreditCard, Wallet, Download, CheckCircle2 } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { enrolledDetail } from "@/lib/data";

const detail = enrolledDetail(0);
const installments = [
  { label: "1/3 — 10/2024", amount: "2 633,34 €", status: "Payé" },
  { label: "2/3 — 01/2025", amount: "2 633,33 €", status: "Payé" },
  { label: "3/3 — 04/2025", amount: "2 633,33 €", status: detail.nextDue === "—" ? "Payé" : "À examiner" },
];

export default function Page() {
  return (
    <PortalShell config={STUDENT_NAV} title="Paiements" sub="Facturation & règlements">
      <PageHead title="Paiements" desc="Frais de dossier, services et acomptes, avec historique et factures." actions={<button className="btn btn-primary btn-sm"><Download size={15}/> Télécharger PDF</button>} />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<CreditCard size={20}/>} tone="blue" value={`${detail.tuition} €`} label="Montant total"/>
        <Stat icon={<Wallet size={20}/>} tone="green" value={`${detail.paid} €`} label="Déjà payé"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone={detail.finState === "À jour" ? "teal" : "gold"} value={detail.nextDue} label="Prochaine échéance"/>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-navy">Historique de paiement</h3>
              <p className="text-sm text-muted">Suivi de vos échéances et factures.</p>
            </div>
            <span className="badge bg-[#E7EDF4] text-navy">{installments.length} lignes</span>
          </div>
          <Table head={["Échéance","Montant","Statut"]}>
            {installments.map((row) => (
              <tr key={row.label} className="hover:bg-surface">
                <td className="px-4 py-3 border-b border-line text-slate">{row.label}</td>
                <td className="px-4 py-3 border-b border-line text-ink font-semibold">{row.amount}</td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={row.status} /></td>
              </tr>
            ))}
          </Table>
        </div>

        <div className="card p-6 bg-surface space-y-4">
          <div className="text-sm text-muted">Récapitulatif</div>
          <div className="grid gap-3">
            <div className="flex justify-between text-sm"><span>Commission agent</span><span>300 €</span></div>
            <div className="flex justify-between text-sm"><span>Profit net</span><span>800 €</span></div>
            <div className="flex justify-between text-sm"><span>Statut des paiements</span><span className="font-semibold text-navy">{detail.finState}</span></div>
          </div>
          <button className="btn btn-primary btn-sm"><CreditCard size={14}/> Payer maintenant</button>
        </div>
      </div>
    </PortalShell>
  );
}
