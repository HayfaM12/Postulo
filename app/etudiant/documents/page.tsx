"use client";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";

export default function Page() {
  return (
    <PortalShell config={STUDENT_NAV} title="Documents" sub="Gestion documentaire (GED)">
      <PageHead title="Documents" desc="Centralisation des pièces réutilisées pour toutes les candidatures."/>
      <div className="card p-6">
        <h4 className="text-[15px] mb-3">Composition de l'écran</h4>
        <ul className="list-disc pl-5 space-y-1.5 text-slate text-[14px]">
          <li>Zone de dépôt drag & drop + OCR</li>
          <li>Grille de fichiers avec statut (Validé / En vérification / Manquant)</li>
        </ul>
        <p className="text-muted text-[13px] mt-4">Cet écran est entièrement maquetté et navigable dans le prototype HTML interactif (<code>Educa_Conseil_Prototype.html</code>). Les composants utilisés (Stat, Table, StatusBadge, Avatar, PortalShell) sont déjà disponibles dans <code>/components</code> pour l'implémentation.</p>
      </div>
    </PortalShell>
  );
}
