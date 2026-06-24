"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Phone, MessageCircle, Mail, ChevronDown, Globe, Check, User, FileText, Send, Award, GraduationCap, Sparkles, Clock, X, Wallet, Plus, BadgeCheck, Pencil } from "lucide-react";
import { PortalShell } from "@/components/portal/Shell";
import { ADMIN_NAV } from "@/components/portal/configs";
import { StatusBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { LEADS, F360 } from "@/lib/data";

const STEP_ICON: Record<string,React.ReactNode> = { user:<User size={18}/>, phone:<Phone size={18}/>, file:<FileText size={18}/>, send:<Send size={18}/>, award:<Award size={18}/>, globe:<Globe size={18}/>, cap:<GraduationCap size={18}/> };

function Donut({ value, label, suffix }:{ value:number; label:string; suffix?:string }) {
  const r=50, C=2*Math.PI*r, len=value/100*C;
  const col = value>=80?"#2B9C6E":value>=50?"#3B82C4":"#E0A042";
  return (<svg viewBox="0 0 140 140" style={{width:120,height:120}}>
    <circle cx="70" cy="70" r={r} fill="none" stroke="#EEF2F7" strokeWidth="14"/>
    <circle cx="70" cy="70" r={r} fill="none" stroke={col} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${len} ${C-len}`} transform="rotate(-90 70 70)"/>
    <text x="70" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="26" fill="#183058">{value}{suffix||""}</text>
    <text x="70" y="86" textAnchor="middle" fontSize="10" fill="#7C8AA0">{label}</text>
  </svg>);
}
function Panel({ title, action, children, pad=true }:{ title:React.ReactNode; action?:React.ReactNode; children:React.ReactNode; pad?:boolean }) {
  return (<div className="panel"><div className="px-5 py-4 border-b border-line flex justify-between items-center gap-2"><h4 className="text-[15px] font-bold text-navy flex items-center gap-2">{title}</h4>{action}</div><div className={pad?"p-5":""}>{children}</div></div>);
}

export function FicheProspect360({ i }:{ i:number }) {
  const [tab,setTab] = useState("ov");
  const L = LEADS[i]; const d = F360;
  const agent = L.agent==="—" ? "Karim Benmoussa" : L.agent;
  const TABS: [string,string,number?][] = [["ov","Vue d'ensemble"],["docs","Documents"],["apps","Candidatures",d.apps.length],["msgs","Messages",23],["fin","Finances"],["tasks","Tâches",12],["act","Activité"],["notes","Notes"]];

  const AiPanel = (<Panel title={<><Sparkles size={16}/> Insights IA <span className="badge bg-teal-50 text-teal-600">IA</span></>}>
    <div className="flex justify-between items-center mb-4"><span className="text-muted text-sm">Niveau de risque</span><span className="badge bg-warn-50 text-[#a9711d]">{d.aiRisk}</span></div>
    <div className="label mb-2">Prochaines actions</div>
    {d.aiActions.map((a,k)=>(<div key={k} className="flex justify-between items-center gap-2 px-3 py-2.5 border border-line rounded-[10px] mb-2">
      <span className="flex items-center gap-2"><span style={{color:a[2]==="high"?"#2B9C6E":a[2]==="med"?"#E0A042":"#7C8AA0"}}><Check size={16}/></span><span className="font-semibold text-[13px] text-navy">{a[0]}</span></span>
      <span className={`badge ${a[2]==="high"?"bg-success-50 text-success":a[2]==="med"?"bg-warn-50 text-[#a9711d]":"bg-[#EEF1F6] text-slate"}`}>{a[1]}</span>
    </div>))}
    <button className="btn w-full justify-center mt-1.5 text-white" style={{background:"linear-gradient(135deg,#183058,#0E9F8E)"}}><Sparkles size={16}/> Tout exécuter (3)</button>
  </Panel>);

  const PipePanel = (<Panel title="Pipeline d'admission">
    <div className="flex items-start overflow-x-auto pb-1">
      {d.pipeline.map((p,k)=>{ const done=p[2]==="done", cur=p[2]==="cur"; return (
        <div key={k} className="flex items-start shrink-0">
          <div className="flex flex-col items-center">
            <div className="w-[42px] h-[42px] rounded-full grid place-items-center" style={{background:done?"#2B9C6E":cur?"#3B82C4":"#EEF2F7",color:done||cur?"#fff":"#7C8AA0",boxShadow:cur?"0 0 0 4px #E9F1FA":"none"}}>{done?<Check size={18}/>:STEP_ICON[p[3]]}</div>
            <div className="text-center mt-1.5"><div className="font-semibold text-[12.5px]" style={{color:done||cur?"#183058":"#7C8AA0"}}>{p[0]}</div><div className="text-muted text-[11px]">{p[1]}</div></div>
          </div>
          {k<d.pipeline.length-1 && <div className="h-[3px] min-w-[20px] flex-1 mt-[20px] mx-1" style={{background:done?"#2B9C6E":"#E4E9F0"}}/>}
        </div>);
      })}
    </div>
  </Panel>);

  const ScorePanel = (<Panel title="Score étudiant">
    <div className="flex items-center gap-4"><Donut value={d.score} label="/100"/>
      <div className="flex-1">{d.breakdown.map((b,k)=>(<div key={k} className="flex justify-between items-center mb-2 text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:b[1]>=18?"#2B9C6E":b[1]>=16?"#3B82C4":"#E0A042"}}/>{b[0]}</span><span className="font-bold text-navy">{b[1]}/{b[2]}</span></div>))}</div>
    </div>
    <span className="badge bg-success-50 text-success w-full justify-center mt-3">Bon score, continuez ! 🚀</span>
  </Panel>);

  const DOC: Record<string,[React.ReactNode,string,string]> = { done:[<Check size={16} key="c"/>,"#2B9C6E","Complété"], pending:[<Clock size={16} key="p"/>,"#E0A042","En attente"], missing:[<X size={16} key="x"/>,"#D4574E","Manquant"] };
  const DocsPanel = (<Panel title="Checklist documents" action={<span className="badge bg-[#EEF1F6] text-slate">{d.docs.filter(x=>x[1]==="done").length}/{d.docs.length}</span>}>
    {d.docs.map((dc,k)=>{const m=DOC[dc[1]]; return (<div key={k} className="flex justify-between items-center py-2.5 border-b border-line last:border-0"><span className="flex items-center gap-2.5"><span style={{color:m[1]}}>{m[0]}</span><span className="font-semibold text-[13.5px] text-navy">{dc[0]}</span></span><span className="text-sm font-semibold" style={{color:m[1]}}>{m[2]}</span></div>);})}
  </Panel>);

  const AppsPanel = (<Panel title={`Candidatures (${d.apps.length})`} action={<button className="text-[13px] text-teal">Voir tout</button>} pad={false}>
    <table className="w-full text-[13.5px]"><thead><tr>{["Université","Programme","Statut","Échéance","Chances"].map(h=>(<th key={h} className="text-left text-[11px] uppercase tracking-wider text-muted font-semibold px-4 py-3 border-b border-line">{h}</th>))}</tr></thead>
    <tbody>{d.apps.map((a,k)=>(<tr key={k}><td className="px-4 py-3 border-b border-line font-semibold">{a[0]}</td><td className="px-4 py-3 border-b border-line text-muted">{a[1]}</td><td className="px-4 py-3 border-b border-line"><StatusBadge status={a[2]}/></td><td className="px-4 py-3 border-b border-line text-muted text-[12.5px]">{a[3]}</td><td className="px-4 py-3 border-b border-line min-w-[120px]"><div className="flex items-center gap-2"><div className="flex-1 h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><i className="block h-full rounded-full" style={{width:`${a[4]}%`,background:a[4]>=80?"#2B9C6E":a[4]>=65?"#3B82C4":"#E0A042"}}/></div><span className="font-bold text-[11px] text-navy">{a[4]}%</span></div></td></tr>))}</tbody></table>
  </Panel>);

  const FinPanel = (<Panel title="Aperçu financier">
    <div className="flex items-center gap-4">
      <div className="flex-1">{([["Frais total",`${d.fin.total} €`,""],["Réglé",`${d.fin.paid} €`,"#2B9C6E"],["Restant",`${d.fin.remaining} €`,"#D4574E"],["Commission agent",`${d.fin.commission} €`,""],["Marge agence",`${d.fin.profit} €`,""]] as [string,string,string][]).map(([k,v,c])=>(<div key={k} className="flex justify-between items-center py-2 border-b border-line last:border-0"><span className="text-muted text-sm">{k}</span><span className="font-bold" style={{color:c||"#183058"}}>{v}</span></div>))}</div>
      <Donut value={d.fin.pct} label="Réglé" suffix="%"/>
    </div>
    <button className="btn btn-soft btn-sm w-full justify-center mt-3"><Wallet size={15}/> Voir les transactions</button>
  </Panel>);

  const ConvPanel = (<div className="panel"><div className="px-5 py-4 border-b border-line"><h4 className="text-[15px] font-bold text-navy flex items-center gap-2"><MessageCircle size={16}/> Conversation récente</h4></div>
    <div className="p-4 flex flex-col gap-2" style={{background:"#E5DDD5"}}>{d.conv.map((c,k)=>(<div key={k} className={`max-w-[80%] px-3 py-2 rounded-xl text-[13px] ${c[0]==="me"?"self-end bg-teal text-white rounded-br-sm":"self-start bg-white rounded-bl-sm"}`}>{c[1]}<div className="text-[10px] opacity-60 text-right mt-0.5">{c[2]}</div></div>))}</div>
    <div className="p-3"><div className="relative"><input className="input pr-10" placeholder="Écrire un message…"/><button className="absolute right-2 top-1/2 -translate-y-1/2 text-teal-600"><Send size={18}/></button></div></div>
  </div>);

  const taskCol = (title:string,arr:[string,string,string][],n:number,col:string)=>(<div className="min-w-[200px] flex-1 bg-[#EEF2F7] rounded-xl p-3">
    <div className="flex justify-between items-center px-1 pb-3 font-display font-bold text-[13px]" style={{color:col}}><span>{title}</span><span className="badge bg-white text-slate">{n}</span></div>
    {arr.map((t,k)=>(<div key={k} className="bg-white border border-line rounded-xl p-3 mb-2.5 shadow-sm"><div className="font-semibold text-[13px] text-navy mb-1.5">{t[0]}</div><div className="flex justify-between items-center">{t[1]?<span className={`badge ${t[1]==="Fort"?"bg-danger-50 text-danger":"bg-warn-50 text-[#a9711d]"}`}>{t[1]}</span>:<span/>}<span className="text-muted text-xs">{t[2]}</span></div></div>))}
    <button className="btn btn-soft btn-sm w-full justify-center"><Plus size={14}/> Ajouter</button>
  </div>);
  const TasksPanel = (<Panel title="Tableau des tâches"><div className="flex gap-4 overflow-x-auto">{taskCol("À faire",d.tasks.todo,3,"#7C8AA0")}{taskCol("En cours",d.tasks.prog,2,"#E0A042")}{taskCol("Terminé",d.tasks.done,5,"#2B9C6E")}</div></Panel>);

  const TL: Record<string,[string,string,React.ReactNode]> = { edit:["#E7EDF4","#183058",<Pencil size={15} key="e"/>], file:["#E9F1FA","#3B82C4",<FileText size={15} key="f"/>], wa:["#E6F6F3","#0C8A7B",<MessageCircle size={15} key="w"/>], wallet:["#FDF4E3","#9a6a14",<Wallet size={15} key="m"/>], send:["#E6F5EE","#2B9C6E",<Send size={15} key="s"/>] };
  const ActPanel = (<Panel title="Journal d'activité" action={<button className="text-[13px] text-teal">Voir tout</button>}>
    {d.timeline.map((e,k)=>{const t=TL[e[0]]; return (<div key={k} className="flex gap-3 py-2.5 border-b border-line last:border-0"><div className="w-[30px] h-[30px] rounded-[9px] grid place-items-center shrink-0" style={{background:t[0],color:t[1]}}>{t[2]}</div><div className="flex-1"><div className="font-semibold text-[13px] text-navy">{e[2]}</div><div className="text-muted text-xs">{e[3]}</div></div><div className="text-muted text-xs whitespace-nowrap">{e[4]}</div></div>);})}
  </Panel>);

  const NotesPanel = (<Panel title="Notes internes" action={<button className="btn btn-soft btn-sm"><Plus size={14}/> Note</button>}><textarea className="input min-h-[140px]" placeholder="Ajouter une note sur l'étudiant…"/></Panel>);

  return (
    <PortalShell config={ADMIN_NAV} title="Fiche étudiant" sub="CRM · Suivi 360° IA">
      <Link href="/admin/leads" className="btn btn-ghost btn-sm mb-4"><ArrowLeft size={15}/> Retour aux étudiants</Link>

      {/* header */}
      <div className="card p-6 mb-5">
        <div className="flex justify-between gap-5 flex-wrap">
          <div className="flex gap-4 items-start">
            <Avatar name={L.name} size={76}/>
            <div>
              <div className="flex gap-2 items-center flex-wrap"><h2 className="text-2xl font-bold text-navy">{L.name}</h2><BadgeCheck size={18} className="text-info"/></div>
              <div className="text-muted text-xs my-1.5">{d.studentId} · Lead ID {d.leadId}</div>
              <div className="flex gap-4 flex-wrap text-sm text-muted"><span className="flex items-center gap-1.5"><Phone size={14}/> {d.phone}</span><span className="flex items-center gap-1.5"><Mail size={14}/> {d.email}</span><span>{d.route}</span></div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap items-start">
            <button className="btn btn-ghost btn-sm"><Phone size={15}/> Appeler</button>
            <button className="btn btn-soft btn-sm"><MessageCircle size={15}/> WhatsApp</button>
            <button className="btn btn-ghost btn-sm"><Mail size={15}/> E-mail</button>
            <button className="btn btn-ghost btn-sm"><ChevronDown size={15}/> Plus</button>
          </div>
        </div>
        <div className="h-px bg-line my-[18px]"/>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div><div className="text-muted text-xs mb-1">Étape</div><span className="badge bg-red-50 text-red-600"><Globe size={12}/> Traitement visa</span></div>
          <div><div className="text-muted text-xs mb-1">Score</div><div className="font-extrabold text-teal-600 text-lg">{d.score}/100</div></div>
          <div><div className="text-muted text-xs mb-1">Conseiller</div><div className="flex items-center gap-2"><Avatar name={agent} size={26}/><span className="font-semibold text-navy text-sm">{agent}</span></div></div>
          <div><div className="text-muted text-xs mb-1">Créé le</div><div className="font-semibold text-navy">{d.created}</div></div>
        </div>
      </div>

      {/* tabs */}
      <div className="flex gap-1 border-b border-line overflow-x-auto mb-5">
        {TABS.map(([id,label,n])=>(<button key={id} onClick={()=>setTab(id)} className={`px-4 py-3 text-[13.5px] font-semibold font-display border-b-2 whitespace-nowrap flex items-center gap-1.5 ${tab===id?"text-teal-600 border-teal":"text-slate border-transparent hover:text-navy"}`}>{label}{n!==undefined && <span className="badge bg-[#EEF1F6] text-slate px-1.5">{n}</span>}</button>))}
      </div>

      {tab==="ov" && (<>
        <div className="grid lg:grid-cols-[1fr_1.3fr_1fr] gap-5 items-start mb-5">{AiPanel}{PipePanel}{ScorePanel}</div>
        <div className="grid lg:grid-cols-[1fr_1.3fr_1fr] gap-5 items-start mb-5">{DocsPanel}{AppsPanel}{FinPanel}</div>
        <div className="grid lg:grid-cols-[1fr_1.3fr_1fr] gap-5 items-start">{ConvPanel}{TasksPanel}{ActPanel}</div>
      </>)}
      {tab==="docs" && <div className="max-w-xl">{DocsPanel}</div>}
      {tab==="apps" && AppsPanel}
      {tab==="msgs" && <div className="max-w-2xl">{ConvPanel}</div>}
      {tab==="fin" && <div className="grid md:grid-cols-2 gap-5 items-start">{FinPanel}{ScorePanel}</div>}
      {tab==="tasks" && TasksPanel}
      {tab==="act" && <div className="max-w-2xl">{ActPanel}</div>}
      {tab==="notes" && <div className="max-w-2xl">{NotesPanel}</div>}
    </PortalShell>
  );
}
