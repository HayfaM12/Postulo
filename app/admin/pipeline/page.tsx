"use client";
import Link from "next/link";
import { Plus, Settings } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { Avatar } from "@/components/ui/Avatar";
import { LEADS, PIPE } from "@/lib/data";

const COL_COLOR: Record<string,string> = { "Nouveau":"#7C8AA0","Contacté":"#3B82C4","Qualifié":"#0E9F8E","Intéressé":"#E2A33B","Dossier ouvert":"#7A3E8E","Admission":"#2B9C6E" };

export default function PipelinePage() {
  return (
    <PortalShell config={ADMIN_NAV} title="Pipeline commercial" sub="Vue Kanban">
      <PageHead title="Pipeline commercial" desc="Glissez-déposez les leads entre les étapes (vue Kanban)."
        actions={<><button className="btn btn-ghost btn-sm"><Settings size={15}/> Configurer</button><button className="btn btn-primary btn-sm"><Plus size={15}/> Lead</button></>}/>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {PIPE.map(stage=>{ const cards = LEADS.filter(l=>l.stage===stage); return (
          <div key={stage} className="min-w-[268px] w-[268px] shrink-0 bg-[#EEF2F7] rounded-xl p-3">
            <div className="flex items-center justify-between px-1.5 pt-1 pb-3 font-display font-bold text-[13px] text-navy"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:COL_COLOR[stage]}}/>{stage}</span><span className="badge bg-[#EEF1F6] text-slate">{cards.length}</span></div>
            {cards.map(l=>(<Link key={l.name} href={`/admin/leads/${LEADS.indexOf(l)}`} className="block bg-white border border-line rounded-xl p-3 mb-2.5 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-center mb-2"><div className="flex items-center gap-2"><Avatar name={l.name} size={30}/><span className="font-semibold text-[13px]">{l.name}</span></div><span className="font-bold text-[13px]" style={{color:l.score>80?"#2B9C6E":"#E0A042"}}>{l.score}</span></div>
              <div className="text-muted text-xs mb-2">{l.prog}</div>
              <div className="flex justify-between items-center"><span className="badge bg-[#EEF1F6] text-slate">{l.src}</span><span className="text-muted text-xs">{l.agent==="—"?"Non assigné":l.agent}</span></div>
            </Link>))}
            <button className="btn btn-soft btn-sm w-full justify-center"><Plus size={15}/> Ajouter</button>
          </div>);
        })}
      </div>
    </PortalShell>
  );
}
