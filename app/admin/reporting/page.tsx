"use client";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";

export default function Page() {
  return (
    <PortalShell config={ADMIN_NAV} title="Reporting" sub="Rapports & exports">
      <PageHead title="Reporting" desc="Rapports détaillés exportables PDF / Excel."/>
      <div className="card p-6">
        <h4 className="text-[15px] mb-3">Composition de l'écran</h4>
        <ul className="list-disc pl-5 space-y-1.5 text-slate text-[14px]">
          <li>Onglets Commercial / Universités / Agents / Financier / Marketing</li>
          <li>Dossiers par destination + top universités</li>
        </ul>
        <p className="text-muted text-[13px] mt-4">Cet écran est entièrement maquetté et navigable dans le prototype HTML interactif (<code>Educa_Conseil_Prototype.html</code>). Les composants utilisés (Stat, Table, StatusBadge, Avatar, PortalShell) sont déjà disponibles dans <code>/components</code> pour l'implémentation.</p>
      </div>
    </PortalShell>
  );
}
