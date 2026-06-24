"use client";
import Link from "next/link";
import { GraduationCap, CheckCircle2, Wallet, Award, Download, Plus, Search, Eye } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { ENROLLED } from "@/lib/data";
import { money } from "@/lib/utils";

export default function EtudiantsPage() {
  return (
    <PortalShell config={ADMIN_NAV} title="Étudiants" sub="CRM · Étudiants inscrits">
      <PageHead title="Étudiants" desc="Étudiants inscrits et suivis par Educa Conseil. Cliquez une ligne pour ouvrir la fiche 360°."
        actions={<><button className="btn btn-ghost btn-sm"><Download size={15}/> Exporter</button><button className="btn btn-primary btn-sm"><Plus size={15}/> Nouvel étudiant</button></>}/>
      <div className="grid md:grid-cols-4 gap-5 mb-5">
        <Stat icon={<GraduationCap size={20}/>} tone="teal" value="1 284" label="Étudiants actifs"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone="green" value="92%" label="Présence moyenne"/>
        <Stat icon={<Wallet size={20}/>} tone="gold" value="5 200 €" label="Soldes dus"/>
        <Stat icon={<Award size={20}/>} tone="blue" value="312" label="Inscriptions 2024/25"/>
      </div>
      <div className="panel">
        <div className="px-5 py-4 border-b border-line flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">{["Tous","Actifs","Soldes dus","Suspendus"].map((t,i)=>(<span key={t} className={`text-[13px] font-medium px-3 py-1.5 rounded-full cursor-pointer ${i===0?"bg-navy text-white":"bg-white border border-line text-slate"}`}>{t}</span>))}</div>
          <div className="relative w-56"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/><input className="input pl-9 py-2" placeholder="Nom, ID, programme…"/></div>
        </div>
        <table className="w-full text-[13.5px]">
          <thead><tr>{["Étudiant","Programme","Année","Présence","Solde","Statut",""].map((h,i)=>(<th key={i} className="text-left text-[11.5px] uppercase tracking-wider text-muted font-semibold px-4 py-3 border-b border-line">{h}</th>))}</tr></thead>
          <tbody>
            {ENROLLED.map((s,i)=>(
              <tr key={i} className="hover:bg-surface cursor-pointer">
                <td className="px-4 py-3 border-b border-line"><Link href={`/admin/etudiants/${i}`} className="flex items-center gap-2.5"><Avatar name={s.name} size={30}/><div><div className="font-semibold text-ink">{s.name}</div><div className="text-muted text-xs">#{s.id}</div></div></Link></td>
                <td className="px-4 py-3 border-b border-line text-muted">{s.prog}</td>
                <td className="px-4 py-3 border-b border-line">{s.year}</td>
                <td className="px-4 py-3 border-b border-line"><span className="font-bold" style={{color:s.presence>=90?"#2B9C6E":s.presence>=80?"#E0A042":"#D4574E"}}>{s.presence}%</span></td>
                <td className="px-4 py-3 border-b border-line font-bold" style={{color:s.balance>0?"#D4574E":"#2B9C6E"}}>{s.balance>0?`${money(s.balance)} €`:"À jour"}</td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={s.status==="Active"?"Validé":"En attente"}/></td>
                <td className="px-4 py-3 border-b border-line"><Link href={`/admin/etudiants/${i}`} className="inline-grid place-items-center w-8 h-8 rounded-lg border border-line text-slate hover:text-teal hover:border-teal"><Eye size={16}/></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
