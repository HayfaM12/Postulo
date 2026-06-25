"use client";
import Link from "next/link";
import { Award, FileText, Download, CheckCircle2 } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { APPLICATIONS } from "@/lib/data";

export default function Page() {
  const admitted = APPLICATIONS.filter((app) => app.status === "Acceptée");
  const waiting = APPLICATIONS.filter((app) => app.status !== "Acceptée");

  return (
    <PortalShell config={STUDENT_NAV} title="Mes admissions" sub="Décisions des universités">
      <PageHead
        title="Mes admissions"
        desc="Lettres d'admission et décisions, avec mise en avant des admissions confirmées."
        actions={<button className="btn btn-primary btn-sm"><Download size={15}/> Exporter</button>}
      />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<Award size={20}/>} tone="green" value={String(admitted.length)} label="Admissions confirmées"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone="gold" value={String(waiting.length)} label="Décisions en attente"/>
        <Stat icon={<FileText size={20}/>} tone="teal" value={String(APPLICATIONS.length)} label="Total candidatures"/>
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="panel p-6 space-y-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted">Admission prioritaire</p>
                <h2 className="text-[22px] font-bold text-navy">Admission acceptée</h2>
              </div>
              <StatusBadge status={admitted[0]?.status ?? "En attente"} />
            </div>
            <p className="text-slate">Félicitations ! Votre dossier pour <strong>{admitted[0]?.prog}</strong> à <strong>{admitted[0]?.uni}</strong> a été accepté. La prochaine étape consiste à confirmer l'offre et payer l'acompte.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="card p-4 bg-surface">
              <p className="text-sm text-muted">Montant acompte</p>
              <p className="text-[22px] font-bold text-navy">750 €</p>
              <p className="text-xs text-muted">À régler avant le 15 juin</p>
            </div>
            <div className="card p-4 bg-surface">
              <p className="text-sm text-muted">Lettre d'admission</p>
              <p className="text-[22px] font-bold text-navy">Prête</p>
              <p className="text-xs text-muted">Téléchargez ou partagez le document</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="btn btn-primary btn-sm"><FileText size={14}/> Voir la lettre</button>
            <button className="btn btn-ghost btn-sm"><Download size={14}/> Télécharger</button>
          </div>
        </div>

        <div className="panel overflow-hidden">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-navy">Décisions récentes</h3>
              <p className="text-sm text-muted">Suivi de toutes vos réponses d'université.</p>
            </div>
            <span className="badge bg-[#E7EDF4] text-navy">{APPLICATIONS.length} dossiers</span>
          </div>
          <div className="p-6">
            <Table head={["Programme","Université","Date","Statut"]}>
              {APPLICATIONS.map((app) => (
                <tr key={app.id} className="hover:bg-surface">
                  <td className="px-4 py-3 border-b border-line text-ink font-semibold">{app.prog}</td>
                  <td className="px-4 py-3 border-b border-line text-slate">{app.uni}</td>
                  <td className="px-4 py-3 border-b border-line text-slate">{app.date}</td>
                  <td className="px-4 py-3 border-b border-line"><StatusBadge status={app.status} /></td>
                </tr>
              ))}
            </Table>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
