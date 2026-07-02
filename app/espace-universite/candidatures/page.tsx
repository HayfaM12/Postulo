"use client";
import { useMemo, useState } from "react";
import { Search, Eye, Filter } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { UNI_NAV } from "@/components/portal/configs";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { APPLICATIONS } from "@/lib/data";

const CANDIDATES = ["Yassine Trabelsi", "Amira Belhaj", "Nour Chebbi"];

export default function Page() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const items = useMemo(
    () => APPLICATIONS.map((app, index) => ({
      ...app,
      candidate: CANDIDATES[index % CANDIDATES.length],
    }))
    .filter((app) => {
      if (filter === "submitted") return app.status === "Soumise";
      if (filter === "review") return app.status === "Documents en attente";
      if (filter === "accepted") return app.status === "Acceptée";
      return true;
    })
    .filter((app) => {
      const needle = query.toLowerCase();
      return (
        app.candidate.toLowerCase().includes(needle) ||
        app.prog.toLowerCase().includes(needle) ||
        app.uni.toLowerCase().includes(needle) ||
        app.id.toLowerCase().includes(needle)
      );
    }),
    [filter, query]
  );

  return (
    <PortalShell config={UNI_NAV} title="Candidatures" sub="Gestion des candidatures">
      <PageHead title="Candidatures" desc="Suivi des candidatures reçues pour votre université." />

      <div className="panel p-6 mb-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-navy">Candidatures</h3>
            <p className="text-sm text-muted">Filtrez et examinez les dossiers en un clic.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Toutes", value: "all" },
              { label: "Soumises", value: "submitted" },
              { label: "À examiner", value: "review" },
              { label: "Acceptées", value: "accepted" },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`btn btn-sm ${filter === tab.value ? "btn-primary" : "btn-ghost"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mt-5 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Recherche par nom, programme ou réf"
            className="input pl-10"
          />
        </div>
      </div>

      <div className="panel p-0 overflow-hidden">
        <Table head={["Réf", "Candidat", "Programme", "Université", "Statut", "Action"]}>
          {items.map((app) => (
            <tr key={app.id} className="hover:bg-surface">
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{app.id}</td>
              <td className="px-4 py-3 border-b border-line text-sm text-ink font-semibold flex items-center gap-3">
                <Avatar name={app.candidate} size={28} />
                {app.candidate}
              </td>
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{app.prog}</td>
              <td className="px-4 py-3 border-b border-line text-slate text-sm">{app.uni}</td>
              <td className="px-4 py-3 border-b border-line"><StatusBadge status={app.status} /></td>
              <td className="px-4 py-3 border-b border-line text-sm font-semibold text-teal cursor-pointer">Examiner</td>
            </tr>
          ))}
        </Table>
      </div>
    </PortalShell>
  );
}
