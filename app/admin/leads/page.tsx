"use client";
import Link from "next/link";
import { Users, Sparkles, CheckCircle2, Clock, Filter, Download, Plus, Search, Eye } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { LEADS } from "@/lib/data";

const STAGE_TO_STATUS: Record<string,string> = { "Qualifié":"Soumise","Dossier ouvert":"Acceptée","Nouveau":"Nouveau","Contacté":"En attente","Intéressé":"En attente" };

export default function LeadsPage() {
  return (
    <PortalShell config={ADMIN_NAV} title="Gestion des leads" sub="Pipeline d'acquisition">
      <PageHead title="Gestion des leads" desc="Base d'étudiants prospects multi-sources avec scoring et assignation. Cliquez une ligne pour ouvrir la fiche 360°."
        actions={<><button className="btn btn-ghost btn-sm"><Filter size={15}/> Filtres</button><button className="btn btn-ghost btn-sm"><Download size={15}/> Importer</button><button className="btn btn-primary btn-sm"><Plus size={15}/> Nouveau lead</button></>}/>
      <div className="grid md:grid-cols-4 gap-5 mb-5">
        <Stat icon={<Users size={20}/>} tone="teal" value="1 284" label="Total leads"/>
        <Stat icon={<Sparkles size={20}/>} tone="gold" value="318" label="Non assignés"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone="green" value="24%" label="Taux conversion"/>
        <Stat icon={<Clock size={20}/>} tone="blue" value="3,2 h" label="Délai 1er contact"/>
      </div>
      <div className="panel">
        <div className="px-5 py-4 border-b border-line flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">{["Tous","Nouveaux","Qualifiés","Chauds (>80)"].map((t,i)=>(<span key={t} className={`text-[13px] font-medium px-3 py-1.5 rounded-full cursor-pointer ${i===0?"bg-navy text-white":"bg-white border border-line text-slate"}`}>{t}</span>))}</div>
          <div className="relative w-56"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/><input className="input pl-9 py-2" placeholder="Nom, programme…"/></div>
        </div>
        <table className="w-full text-[13.5px]">
          <thead><tr>{["","Lead","Source","Intérêt","Score","Étape","Agent",""].map((h,i)=>(<th key={i} className="text-left text-[11.5px] uppercase tracking-wider text-muted font-semibold px-4 py-3 border-b border-line">{h}</th>))}</tr></thead>
          <tbody>
            {LEADS.map((l,i)=>(
              <tr key={i} className="hover:bg-surface cursor-pointer group">
                <td className="px-4 py-3 border-b border-line"><input type="checkbox" onClick={e=>e.stopPropagation()}/></td>
                <td className="px-4 py-3 border-b border-line"><Link href={`/admin/leads/${i}`} className="flex items-center gap-2.5"><Avatar name={l.name} size={30}/><span className="font-semibold text-ink">{l.name}</span></Link></td>
                <td className="px-4 py-3 border-b border-line"><span className="badge bg-[#EEF1F6] text-slate">{l.src}</span></td>
                <td className="px-4 py-3 border-b border-line text-muted">{l.prog}</td>
                <td className="px-4 py-3 border-b border-line"><span className="font-bold" style={{color:l.score>80?"#2B9C6E":l.score>65?"#E0A042":"#7C8AA0"}}>{l.score}</span></td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={STAGE_TO_STATUS[l.stage] ?? "Nouveau"}/></td>
                <td className="px-4 py-3 border-b border-line">{l.agent==="—"?<span className="text-muted">Non assigné</span>:l.agent}</td>
                <td className="px-4 py-3 border-b border-line"><Link href={`/admin/leads/${i}`} className="inline-grid place-items-center w-8 h-8 rounded-lg border border-line text-slate hover:text-teal hover:border-teal"><Eye size={16}/></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
