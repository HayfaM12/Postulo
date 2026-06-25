"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Check, FileText, MessageSquare } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { StatusBadge } from "@/components/ui/Badge";
import { APPLICATIONS, STEPS } from "@/lib/data";

function Ribbon({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center shrink-0">
          <div className={`w-[24px] h-[24px] rounded-full grid place-items-center font-bold font-display text-[10px] border-2 ${
            i < current ? "bg-teal border-teal text-white" : 
            i === current ? "bg-navy border-navy text-white" : 
            "border-line text-muted bg-white"
          }`}>
            {i < current ? <Check size={12} /> : i + 1}
          </div>
          {i < STEPS.length - 1 && <div className={`w-[20px] h-0.5 mx-1 ${i < current ? "bg-teal" : "bg-line"}`} />}
        </div>
      ))}
    </div>
  );
}

export default function CandidaturesPage() {
  const [filter, setFilter] = useState("all");

  const filteredApps = APPLICATIONS.filter(app => {
    if (filter === "all") return true;
    if (filter === "ongoing") return ["Soumise", "Documents en attente"].includes(app.status);
    if (filter === "accepted") return app.status === "Acceptée";
    if (filter === "rejected") return app.status === "Refusée";
    return true;
  });

  const filterButtons = [
    { value: "all", label: "Toutes", count: APPLICATIONS.length },
    { value: "ongoing", label: "En cours", count: APPLICATIONS.filter(a => ["Soumise", "Documents en attente"].includes(a.status)).length },
    { value: "accepted", label: "Acceptées", count: APPLICATIONS.filter(a => a.status === "Acceptée").length },
    { value: "rejected", label: "Refusées", count: APPLICATIONS.filter(a => a.status === "Refusée").length },
  ];

  return (
    <PortalShell config={STUDENT_NAV} title="Mes candidatures" sub="Suivi en temps réel">
      <PageHead 
        title="Mes candidatures" 
        desc="Suivi de vos dossiers de candidature en temps réel"
        actions={<Link href="/etudiant/candidatures/nouvelle" className="btn btn-primary btn-sm"><Plus size={15}/> Nouvelle candidature</Link>}
      />
      
      {/* Filtres */}
      <div className="flex gap-2.5 mb-6 flex-wrap">
        {filterButtons.map(btn => (
          <button
            key={btn.value}
            onClick={() => setFilter(btn.value)}
            className={`px-4 py-2 rounded-[8px] text-sm font-medium transition ${
              filter === btn.value
                ? "bg-teal text-white"
                : "bg-surface text-slate border border-line hover:border-teal hover:text-teal"
            }`}
          >
            {btn.label} <span className={`inline-block ml-2 px-2 py-0.5 rounded-full text-xs ${filter === btn.value ? "bg-white/20" : "bg-line text-muted"}`}>{btn.count}</span>
          </button>
        ))}
      </div>

      {/* Cartes de candidature */}
      <div className="space-y-5">
        {filteredApps.length > 0 ? (
          filteredApps.map(app => (
            <div key={app.id} className="card overflow-hidden">
              {/* En-tête */}
              <div className="px-6 py-4 border-b border-line bg-gradient-to-r from-navy/5 to-teal/5 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-navy">{app.prog}</h3>
                    <StatusBadge status={app.status} />
                  </div>
                  <p className="text-sm text-slate">{app.uni}</p>
                  <p className="text-xs text-muted mt-1">Dossier {app.id}</p>
                </div>
                <div className="text-right text-xs text-muted">
                  Soumise le<br/>{app.date}
                </div>
              </div>

              {/* Ruban de progression */}
              <div className="px-6 py-4 border-b border-line bg-surface">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate uppercase tracking-wider">Progression</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    app.step >= 6 ? "bg-success/10 text-success" :
                    app.step >= 5 ? "bg-teal/10 text-teal" :
                    "bg-gold/10 text-gold"
                  }`}>
                    {app.step} / {STEPS.length}
                  </span>
                </div>
                <Ribbon current={app.step} />
              </div>

              {/* Actions */}
              <div className="px-6 py-4 flex items-center gap-3 justify-end bg-surface">
                <button className="btn btn-ghost btn-sm"><FileText size={14}/> Mes documents</button>
                <button className="btn btn-ghost btn-sm"><MessageSquare size={14}/> Contacter</button>
              </div>
            </div>
          ))
        ) : (
          <div className="card p-12 text-center">
            <p className="text-muted mb-3">Aucune candidature trouvée pour ce filtre</p>
            <Link href="/etudiant/candidatures/nouvelle" className="btn btn-primary btn-sm">
              <Plus size={15}/> Créer ma première candidature
            </Link>
          </div>
        )}
      </div>
    </PortalShell>
  );
}
