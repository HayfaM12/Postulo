"use client";
import Link from "next/link";
import { FileText, Award, Layers, CreditCard, Search, Plus, Check } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { Table } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { APPLICATIONS, STEPS } from "@/lib/data";

function Ribbon({ current }:{ current:number }) {
  return (<div className="flex items-center overflow-x-auto">
    {STEPS.map((s,i)=>(<div key={s} className="flex items-center shrink-0">
      <div className="flex items-center gap-2.5">
        <div className={`w-[30px] h-[30px] rounded-full grid place-items-center font-bold font-display text-[13px] border-2 ${i<current?"bg-teal border-teal text-white":i===current?"bg-navy border-navy text-white":"border-line text-muted bg-white"}`}>{i<current?<Check size={14}/>:i+1}</div>
        <span className={`text-[12.5px] font-semibold whitespace-nowrap ${i===current?"text-navy":"text-slate"}`}>{s}</span>
      </div>
      {i<STEPS.length-1 && <div className={`w-[34px] h-0.5 mx-1 ${i<current?"bg-teal":"bg-line"}`}/>}
    </div>))}
  </div>);
}

export default function StudentDashboard() {
  return (
    <PortalShell config={STUDENT_NAV} title="Tableau de bord" sub="Espace étudiant">
      <PageHead title="Bonjour Amira 👋" desc="Voici l'avancement de votre projet d'études à l'international."
        actions={<><Link href="/recherche" className="btn btn-ghost btn-sm"><Search size={15}/> Explorer</Link><Link href="/etudiant/candidatures" className="btn btn-primary btn-sm"><Plus size={15}/> Nouvelle candidature</Link></>}/>
      <div className="grid md:grid-cols-4 gap-5 mb-6">
        <Stat icon={<FileText size={20}/>} tone="teal" value="3" label="Candidatures actives" trend="+1"/>
        <Stat icon={<Award size={20}/>} tone="green" value="1" label="Admission obtenue"/>
        <Stat icon={<Layers size={20}/>} tone="gold" value="4/5" label="Documents validés"/>
        <Stat icon={<CreditCard size={20}/>} tone="blue" value="270 €" label="Total réglé"/>
      </div>
      <div className="panel mb-6"><div className="px-5 py-4 border-b border-line flex justify-between items-center"><h4 className="text-[15px]">Votre parcours</h4><span className="badge bg-[#E7EDF4] text-navy">Étape : Soumis</span></div><div className="p-5"><Ribbon current={4}/></div></div>
      <div className="panel"><div className="px-5 py-4 border-b border-line flex justify-between items-center"><h4 className="text-[15px]">Candidatures récentes</h4><Link href="/etudiant/candidatures" className="text-[13px] text-teal">Tout voir</Link></div>
        <Table head={["Programme","Université","Statut"]}>
          {APPLICATIONS.map(a=>(<tr key={a.id} className="hover:bg-surface"><td className="px-4 py-3 border-b border-line text-ink font-semibold">{a.prog}</td><td className="px-4 py-3 border-b border-line text-slate">{a.uni}</td><td className="px-4 py-3 border-b border-line"><StatusBadge status={a.status}/></td></tr>))}
        </Table>
      </div>
    </PortalShell>
  );
}
