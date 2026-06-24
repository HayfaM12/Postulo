"use client";
import { useState, Fragment } from "react";
import Link from "next/link";
import { ChevronRight, ChevronDown, Pencil, FileText, Award, Wallet, BarChart3, Mail, Phone, MapPin, Calendar, Flag, BookOpen, GraduationCap, Building2, Home, Check, Download, MessageSquare, Bell, Layers } from "lucide-react";
import { PortalShell } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { ENROLLED, enrolledDetail } from "@/lib/data";
import { gradient, initials, money } from "@/lib/utils";

const TABS: [string,string][] = [["overview","Vue d'ensemble"],["parcours","Parcours & Inscriptions"],["finances","Finances"],["assiduite","Assiduité"],["documents","Documents"],["comms","Communications"],["history","Historique"]];

function DonutPct({ pct }:{ pct:number }) {
  const r=52, C=2*Math.PI*r, len=pct/100*C; const col=pct>=90?"#2B9C6E":pct>=80?"#E0A042":"#D4574E";
  return (<svg viewBox="0 0 140 140" style={{width:128,height:128}}>
    <circle cx="70" cy="70" r={r} fill="none" stroke="#EEF2F7" strokeWidth="16"/>
    <circle cx="70" cy="70" r={r} fill="none" stroke={col} strokeWidth="16" strokeLinecap="round" strokeDasharray={`${len} ${C-len}`} transform="rotate(-90 70 70)"/>
    <text x="70" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="26" fill="#0F2A43">{pct}%</text>
    <text x="70" y="86" textAnchor="middle" fontSize="10" fill="#7C8AA0">Présence</text>
  </svg>);
}
function SCard({ icon, bg, fg, title, value, pct, bar }:{ icon:React.ReactNode; bg:string; fg:string; title:string; value:string; pct:number; bar:string }) {
  return (<div className="bg-white border border-line rounded-2xl p-4 text-center">
    <div className="w-[46px] h-[46px] rounded-full grid place-items-center mx-auto mb-2.5" style={{background:bg,color:fg}}>{icon}</div>
    <div className="text-[12.5px] text-muted font-semibold">{title}</div>
    <div className="text-[13.5px] font-bold text-navy font-display">{value}</div>
    <div className="h-1 rounded-full bg-line mt-2.5 overflow-hidden"><i className="block h-full rounded-full" style={{width:`${pct}%`,background:bar}}/></div>
  </div>);
}
function KV({ k, v }:{ k:string; v:string }) {
  return (<div className="flex justify-between items-center py-2.5 border-b border-line last:border-0 text-[13.5px]"><span className="text-muted">{k}</span><span className="text-navy font-semibold text-right">{v}</span></div>);
}
function Panel({ title, action, children }:{ title:string; action?:React.ReactNode; children:React.ReactNode }) {
  return (<div className="panel"><div className="px-5 py-4 border-b border-line flex justify-between items-center"><h4 className="text-[15px]">{title}</h4>{action}</div><div className="p-5">{children}</div></div>);
}

export function FicheEnrolled({ i }:{ i:number }) {
  const [tab,setTab] = useState("overview");
  const s = ENROLLED[i]; const d = enrolledDetail(i);
  const TL: Record<string,[string,string]> = { green:["#E6F5EE","#2B9C6E"], gold:["#FDF4E3","#9a6a14"], blue:["#E9F1FA","#3B82C4"], navy:["#E7EDF4","#0F2A43"], teal:["#E6F6F3","#0C8A7B"] };
  const ACT_ICON: Record<string,React.ReactNode> = { check:<Check size={16}/>, wallet:<Wallet size={16}/>, file:<FileText size={16}/>, mail:<Mail size={16}/>, user:<GraduationCap size={16}/> };
  const COMM_ICON: Record<string,React.ReactNode> = { bell:<Bell size={16}/>, msg:<MessageSquare size={16}/>, mail:<Mail size={16}/> };

  const InfoPanel = (<Panel title="Informations personnelles" action={<button className="btn btn-ghost btn-sm"><Pencil size={14}/> Modifier</button>}>
    <KV k="Sexe" v={d.sex}/><KV k="Situation" v={d.civil}/><KV k="Téléphone" v={d.phone}/><KV k="Email perso." v={d.emailPerso}/><KV k="Adresse" v={d.addr}/><KV k="Contact d'urgence" v={d.emergency}/>
  </Panel>);
  const ParcoursPanel = (<Panel title="Parcours actuel" action={<button onClick={()=>setTab("parcours")} className="text-[13px] text-teal">Voir le détail</button>}>
    {d.parcours.map((p,k)=>(<div key={k} className="grid grid-cols-[46px_22px_1fr_auto] gap-2.5 items-start pb-4 relative">
      <div className="text-[13px] text-muted font-semibold font-display">{p[0]}</div>
      <div className="relative flex justify-center">
        <div className={`w-[18px] h-[18px] rounded-full border-2 z-10 grid place-items-center text-white text-[10px] ${p[4]==="done"?"border-success bg-success":p[4]==="cur"?"border-teal bg-teal":"border-line bg-white"}`}>{p[4]==="done"?<Check size={10}/>:""}</div>
        {k<d.parcours.length-1 && <div className="absolute top-[18px] -bottom-4 w-0.5 bg-line"/>}
      </div>
      <div><div className="font-semibold text-navy text-[13.5px]">{p[1]}</div><div className="text-muted text-xs">{p[2]}</div></div>
      <StatusBadge status={p[3]==="Admise"||p[3]==="Validée"?"Validé":p[3]==="En cours"?"À examiner":"En attente"}/>
    </div>))}
  </Panel>);
  const FinPanel = (<Panel title="Finances" action={<StatusBadge status={d.finState==="À jour"?"Validé":"En attente"}/>}>
    <KV k="Situation financière" v={d.finState}/><KV k="Solde dû" v={s.balance>0?`${money(s.balance)} €`:"0,00 €"}/><KV k="Frais de scolarité 2024/2025" v={`${money(d.tuition)} €`}/><KV k="Déjà réglé" v={`${money(d.paid)} €`}/><KV k="Mode de paiement" v={d.mode}/><KV k="Prochaine échéance" v={d.nextDue}/>
  </Panel>);
  const AttendPanel = (<Panel title="Assiduité" action={<button onClick={()=>setTab("assiduite")} className="text-[13px] text-teal">Voir le détail</button>}>
    <div className="flex items-center gap-5"><DonutPct pct={s.presence}/><div className="flex-1"><KV k="Cours suivis" v={d.courses}/><KV k="Absences justifiées" v={String(d.absJ)}/><KV k="Absences non justifiées" v={String(d.absNJ)}/><KV k="Retards" v={String(d.late)}/></div></div>
  </Panel>);
  const CommsPanel = (<Panel title="Dernières communications" action={<button onClick={()=>setTab("comms")} className="text-[13px] text-teal">Voir tout</button>}>
    {d.comms.map((c,k)=>(<div key={k} className="flex items-center gap-3 py-2.5 border-b border-line last:border-0"><div className="w-[30px] h-[30px] rounded-[9px] grid place-items-center bg-teal-50 text-teal-600 shrink-0">{COMM_ICON[c[0]]}</div><div className="flex-1 min-w-0"><div className="font-semibold text-[13px] text-navy">{c[1]}</div><div className="text-muted text-xs truncate max-w-[260px]">{c[2]}</div></div><div className="text-muted text-xs whitespace-nowrap">{c[3]}</div></div>))}
  </Panel>);
  const DocsPanel = (<Panel title="Documents récents" action={<button onClick={()=>setTab("documents")} className="text-[13px] text-teal">Voir tout</button>}>
    {d.docs.map((dc,k)=>(<div key={k} className="flex items-center gap-3 py-2.5 border-b border-line last:border-0"><div className="w-[30px] h-[30px] rounded-[9px] grid place-items-center bg-danger-50 text-danger shrink-0"><FileText size={16}/></div><div className="flex-1"><div className="font-semibold text-[13px] text-navy">{dc[0]}</div><div className="text-muted text-xs">{dc[1]}</div></div><button className="p-1.5 text-slate hover:text-teal"><Download size={16}/></button></div>))}
  </Panel>);
  const Activity = (<div className="panel mt-5"><div className="px-5 py-4 border-b border-line flex justify-between items-center"><h4 className="text-[15px]">Activité récente</h4><button onClick={()=>setTab("history")} className="text-[13px] text-teal">Voir tout</button></div>
    <div className="p-5 grid grid-cols-2 md:grid-cols-5 gap-4">{d.activity.map((a,k)=>{const c=TL[a[1]]; return (<div key={k}><div className="w-[30px] h-[30px] rounded-[9px] grid place-items-center mb-2" style={{background:c[0],color:c[1]}}>{ACT_ICON[a[0]]}</div><div className="font-semibold text-[13px] text-navy">{a[2]}</div><div className="text-muted text-xs">{a[3]}</div><div className="text-muted text-xs mt-0.5">{a[4]}</div></div>);})}</div>
  </div>);

  return (
    <PortalShell config={ADMIN_NAV} title="Fiche 360°" sub="CRM · Étudiants">
      {/* breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] text-muted mb-3.5"><Link href="/admin/dashboard">CRM</Link><ChevronRight size={14}/><Link href="/admin/etudiants">Étudiants</Link><ChevronRight size={14}/><span className="font-semibold text-navy">Fiche 360°</span></div>
      <div className="flex justify-end gap-2 mb-4"><button className="btn btn-ghost btn-sm"><ChevronDown size={15}/> Plus d'actions</button><button className="btn btn-navy btn-sm"><Pencil size={15}/> Modifier</button></div>

      {/* header */}
      <div className="card p-6">
        <div className="flex justify-between gap-6 flex-wrap">
          <div className="flex gap-4 items-start flex-1 min-w-[280px]">
            <div className="text-center"><Avatar name={s.name} size={84} /><span className="badge bg-success-50 text-success mt-2">● {s.status}</span></div>
            <div className="flex-1"><div className="flex gap-2 items-center flex-wrap"><h2 className="text-2xl font-bold text-navy">{s.name}</h2><span className="badge bg-teal-50 text-teal-600">Étudiante</span></div>
              <div className="text-muted text-[13px] my-1.5">#{s.id}</div>
              <div className="flex gap-5 flex-wrap text-[13px] text-muted">
                <span className="flex items-center gap-1.5"><Mail size={15}/> {d.email}</span><span className="flex items-center gap-1.5"><Phone size={15}/> {d.phone}</span><span className="flex items-center gap-1.5"><MapPin size={15}/> {d.addr}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1.5 self-center text-[13px]">
            {([["birth","Née le",d.birth],["nat","Nationalité",d.nat],["prog","Programme",s.prog],["lvl","Niveau",d.level],["campus","Campus",s.campus],["entry","Entrée",d.entry]] as [string,string,string][]).map(([key,label,val])=>(
              <Fragment key={key}>
                <span className="flex items-center gap-1.5 text-muted">{key==="birth"?<Calendar size={14}/>:key==="nat"?<Flag size={14}/>:key==="prog"?<BookOpen size={14}/>:key==="lvl"?<GraduationCap size={14}/>:key==="campus"?<Building2 size={14}/>:<Home size={14}/>} {label}</span>
                <span className="font-semibold text-navy">{val}</span>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="h-px bg-line my-[18px]"/>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          <SCard icon={<FileText size={20}/>} bg="#E6F6F3" fg="#0C8A7B" title="Dossier" value="Complet" pct={100} bar="#0E9F8E"/>
          <SCard icon={<Award size={20}/>} bg="#E9F1FA" fg="#3B82C4" title="Inscription" value="2024 / 2025" pct={100} bar="#3B82C4"/>
          <SCard icon={<Wallet size={20}/>} bg={s.balance>0?"#FBEBE9":"#E6F5EE"} fg={s.balance>0?"#D4574E":"#2B9C6E"} title="Finances" value={s.balance>0?`${money(s.balance)} € dû`:"À jour"} pct={s.balance>0?60:100} bar={s.balance>0?"#D4574E":"#2B9C6E"}/>
          <SCard icon={<BarChart3 size={20}/>} bg={s.presence>=90?"#E6F5EE":"#FCF3E3"} fg={s.presence>=90?"#2B9C6E":"#a9711d"} title="Assiduité" value={`${s.presence}% présence`} pct={s.presence} bar={s.presence>=90?"#2B9C6E":"#E0A042"}/>
        </div>
      </div>

      {/* tabs */}
      <div className="flex gap-1 border-b border-line overflow-x-auto my-5">
        {TABS.map(([id,label])=>(<button key={id} onClick={()=>setTab(id)} className={`px-4 py-3 text-[13.5px] font-semibold font-display border-b-2 whitespace-nowrap ${tab===id?"text-teal-600 border-teal":"text-slate border-transparent hover:text-navy"}`}>{label}</button>))}
      </div>

      {/* body */}
      {tab==="overview" && (<>
        <div className="grid md:grid-cols-3 gap-5 items-start">{InfoPanel}{ParcoursPanel}{FinPanel}</div>
        <div className="grid md:grid-cols-3 gap-5 items-start mt-5">{AttendPanel}{CommsPanel}{DocsPanel}</div>
        {Activity}
      </>)}
      {tab==="parcours" && (<div className="grid md:grid-cols-2 gap-5 items-start">{ParcoursPanel}{InfoPanel}</div>)}
      {tab==="finances" && (<div className="grid md:grid-cols-2 gap-5 items-start">{FinPanel}
        <Panel title="Échéancier">
          <table className="w-full text-[13.5px]"><thead><tr><th className="text-left text-[11.5px] uppercase tracking-wider text-muted font-semibold py-2">Échéance</th><th className="text-left text-[11.5px] uppercase tracking-wider text-muted font-semibold py-2">Montant</th><th className="text-left text-[11.5px] uppercase tracking-wider text-muted font-semibold py-2">Statut</th></tr></thead>
          <tbody>{[["1/3 — 10/2024","2 633,34 €"],["2/3 — 01/2025","2 633,33 €"],["3/3 — 04/2025","2 633,33 €"]].map((r,k)=>(<tr key={k}><td className="py-2.5 font-semibold border-t border-line">{r[0]}</td><td className="py-2.5 border-t border-line">{r[1]}</td><td className="py-2.5 border-t border-line"><StatusBadge status="Payé"/></td></tr>))}</tbody></table>
        </Panel>
      </div>)}
      {tab==="assiduite" && (<div className="grid md:grid-cols-2 gap-5 items-start">{AttendPanel}
        <Panel title="Présence par mois">
          <div className="flex items-end gap-3 h-40">{[["Sep",96],["Oct",92],["Nov",90],["Déc",94],["Jan",88],["Fév",95]].map(([m,v],k)=>(<div key={k} className="flex-1 h-full flex flex-col items-center justify-end gap-2"><div className="w-full max-w-[34px] rounded-t-md" style={{height:`${v as number}%`,background:"linear-gradient(#0E9F8E,#3fd0bd)"}}/><span className="text-[11px] text-muted">{m}</span></div>))}</div>
        </Panel>
      </div>)}
      {tab==="documents" && (<div className="grid md:grid-cols-2 gap-5 items-start">{DocsPanel}
        <div className="card p-8 border-dashed text-center text-muted"><Layers size={28} className="mx-auto mb-2"/><div className="font-semibold text-navy">Déposez un document</div><div className="text-xs mt-1">Glissez un fichier ici (OCR automatique)</div></div>
      </div>)}
      {tab==="comms" && CommsPanel}
      {tab==="history" && Activity}
    </PortalShell>
  );
}
