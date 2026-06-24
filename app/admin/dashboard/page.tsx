"use client";
import Link from "next/link";
import { Users, FileText, Award, Wallet, Download } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Avatar } from "@/components/ui/Avatar";
import { LEADS } from "@/lib/data";

export default function AdminDashboard() {
  const funnel: [string,number,number,string][] = [["Leads",1284,100,"#0E9F8E"],["Qualifiés",642,50,"#1C8C7E"],["Dossiers",312,24,"#1E4870"],["Admissions",187,15,"#2B9C6E"],["Inscrits",142,11,"#E2A33B"]];
  return (
    <PortalShell config={ADMIN_NAV} title="Dashboard global" sub="CRM Administration">
      <PageHead title="Dashboard global" desc="Vue 360° de l'activité — acquisition, dossiers et revenus." actions={<button className="btn btn-primary btn-sm"><Download size={15}/> Rapport</button>}/>
      <div className="grid md:grid-cols-4 gap-5 mb-6">
        <Stat icon={<Users size={20}/>} tone="teal" value="1 284" label="Leads (30 j)" trend="+22%"/>
        <Stat icon={<FileText size={20}/>} tone="blue" value="312" label="Dossiers actifs" trend="+8%"/>
        <Stat icon={<Award size={20}/>} tone="green" value="187" label="Admissions" trend="+15%"/>
        <Stat icon={<Wallet size={20}/>} tone="gold" value="86 400 €" label="Revenus (mois)" trend="+19%"/>
      </div>
      <div className="grid md:grid-cols-2 gap-5 items-start">
        <div className="panel"><div className="px-5 py-4 border-b border-line"><h4 className="text-[15px]">Entonnoir commercial</h4></div><div className="p-5">
          {funnel.map(([l,v,w,c])=>(<div key={l} className="mb-4"><div className="flex justify-between text-[13px] mb-2"><span className="text-slate">{l}</span><span className="text-navy font-bold">{v.toLocaleString("fr-FR")}</span></div><div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><i className="block h-full rounded-full" style={{width:`${w}%`,background:c as string}}/></div></div>))}
        </div></div>
        <div className="panel"><div className="px-5 py-4 border-b border-line flex justify-between items-center"><h4 className="text-[15px]">Leads récents</h4><Link href="/admin/leads" className="text-[13px] text-teal">Tout voir</Link></div>
          <table className="w-full"><tbody>{LEADS.slice(0,5).map(l=>(<tr key={l.name} className="hover:bg-surface"><td className="px-4 py-3 border-b border-line"><div className="flex items-center gap-2.5"><Avatar name={l.name} size={30}/><div><div className="text-ink font-semibold text-[13.5px]">{l.name}</div><div className="text-muted text-xs">{l.prog}</div></div></div></td><td className="px-4 py-3 border-b border-line text-right"><span className="font-bold" style={{color:l.score>80?"#2B9C6E":l.score>65?"#E0A042":"#7C8AA0"}}>{l.score}</span></td></tr>))}</tbody></table>
        </div>
      </div>
    </PortalShell>
  );
}
