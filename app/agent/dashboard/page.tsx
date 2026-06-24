"use client";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { AGENT_NAV } from "@/components/portal/configs";

export default function Page() {
  return (
    <PortalShell config={AGENT_NAV} title="Tableau de bord" sub="Espace agent partenaire">
      <PageHead title="Tableau de bord" desc="Activité, étudiants suivis et commissions."/>
      <div className="card p-6">
        <h4 className="text-[15px] mb-3">Composition de l'écran</h4>
        <ul className="list-disc pl-5 space-y-1.5 text-slate text-[14px]">
          <li>Stats : étudiants / dossiers / admissions / commissions</li>
          <li>Graphe performance 6 mois + répartition par statut</li>
        </ul>
        <p className="text-muted text-[13px] mt-4">Cet écran est entièrement maquetté et navigable dans le prototype HTML interactif (<code>Educa_Conseil_Prototype.html</code>). Les composants utilisés (Stat, Table, StatusBadge, Avatar, PortalShell) sont déjà disponibles dans <code>/components</code> pour l'implémentation.</p>
      </div>
    </PortalShell>
  );
}
