"use client";
import { User, CheckCircle2, Award } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Avatar } from "@/components/ui/Avatar";
import { Table } from "@/components/ui/Table";
import { studentRecord, enrolledDetail, F360 } from "@/lib/data";

// Sources
const sr = studentRecord(0) as any;
const ed = enrolledDetail(0) as any;
const f360 = F360 as any;

const profilAcademique = {
  niveauEtudes: ed?.level ?? sr?.level ?? "—",
  domaineSouhaite:  "IT",
  etablissementActuel:  "FST",
  moyenne: "—",
};

const preferences = {
  destinationsSouhaitees: sr?.target ? [sr.target] : (f360?.route ? [f360.route] : []),
  budgetAnnuelMax: sr?.budget ?? f360?.fin?.total ?? "—",
  langueEnseignement: ed?.parcours?.[0]?.[2]?.includes("Anglais") ? "Anglais" : "—",
};

const profilsLinguistiques = [
  { langue: "Anglais", niveau: "C1", certification: "TOEFL 100" },
  { langue: "Français", niveau: "B2", certification: "—" },
];

export default function Page() {
  return (
    <PortalShell config={STUDENT_NAV} title="Profil" sub="Mes informations">
      <PageHead title="Profil" desc="Informations personnelles, parcours académique et préférences." />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<User size={20} />} tone="teal" value={profilAcademique.niveauEtudes} label="Niveau d'études" />
        <Stat icon={<Award size={20} />} tone="green" value={String(preferences.destinationsSouhaitees.length)} label="Destinations souhaitées" />
        <Stat icon={<CheckCircle2 size={20} />} tone="blue" value={ed?.finState ?? "—"} label="Statut financier" />
      </div>

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-5">
        <div className="panel p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar name={sr?.email ? sr.email.split("@")[0] : "Utilisateur"} size={72} />
            <div>
              <div className="text-[22px] font-bold text-navy">{sr?.email ? sr.email.split("@")[0] : (ed?.name ?? "Utilisateur")}</div>
              <div className="text-sm text-muted">Étudiant · {profilAcademique.niveauEtudes}</div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-[15px] mb-3">Informations personnelles</h4>
            <Table>
              {[
                ["Date de naissance", sr?.birth ?? ed?.birth ?? "—"],
                ["Nationalité", sr?.nat ?? ed?.nat ?? "—"],
                ["Pays de résidence", sr?.city ?? "—"],
                ["Téléphone", sr?.phone ?? ed?.phone ?? "—"],
                ["Email", sr?.email ?? ed?.emailPerso ?? "—"],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-white/50">
                  <td className="px-4 py-3 border-b border-line text-slate text-sm">{row[0]}</td>
                  <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">{row[1]}</td>
                </tr>
              ))}
            </Table>
          </div>

          <div>
            <h4 className="text-[15px] mb-3">Profil académique</h4>
            <Table>
              {[
                ["Niveau d'études", profilAcademique.niveauEtudes],
                ["Domaine souhaité", profilAcademique.domaineSouhaite],
                ["Établissement actuel", profilAcademique.etablissementActuel],
                ["Moyenne", profilAcademique.moyenne],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-white/50">
                  <td className="px-4 py-3 border-b border-line text-slate text-sm">{row[0]}</td>
                  <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">{row[1]}</td>
                </tr>
              ))}
            </Table>
          </div>
        </div>

        <div className="space-y-5">
          <div className="panel p-6">
            <h4 className="text-[15px] mb-3">Préférences</h4>
            <Table>
              {[
                ["Destinations souhaitées", preferences.destinationsSouhaitees.join(", ") || "—"],
                ["Budget annuel max", preferences.budgetAnnuelMax ?? "—"],
                ["Langue d'enseignement", preferences.langueEnseignement ?? "—"],
              ].map((row) => (
                <tr key={row[0]} className="hover:bg-white/50">
                  <td className="px-4 py-3 border-b border-line text-slate text-sm">{row[0]}</td>
                  <td className="px-4 py-3 border-b border-line text-ink font-semibold text-sm">{row[1]}</td>
                </tr>
              ))}
            </Table>
          </div>

          <div className="panel p-6">
            <h4 className="text-[15px] mb-3">Profil linguistique</h4>
            <Table head={["Langue", "Niveau", "Certification"]}>
              {profilsLinguistiques.map((p, i) => (
                <tr key={i} className="hover:bg-surface">
                  <td className="px-4 py-3 border-b border-line font-semibold text-ink">{p.langue}</td>
                  <td className="px-4 py-3 border-b border-line text-slate">{p.niveau}</td>
                  <td className="px-4 py-3 border-b border-line text-slate">{p.certification}</td>
                </tr>
              ))}
            </Table>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
