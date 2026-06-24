import Link from "next/link";
import { Star, MapPin, Clock, Globe, Calendar, Heart, ArrowRight } from "lucide-react";
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { UniLogo } from "@/components/ui/Avatar";
import { UNIS, PROGRAMS, uniById } from "@/lib/data";
import { gradient } from "@/lib/utils";

export function generateStaticParams() { return UNIS.map(u=>({ id:u.id })); }

export default function UniPage({ params }:{ params:{ id:string } }) {
  const u = uniById(params.id) ?? UNIS[0];
  const progs = PROGRAMS.filter(p=>p.uniId===u.id);
  const info: [string,string][] = [["Type",u.type],["Ville",`${u.city}, ${u.country}`],["Langue",u.lang],["Étudiants",u.students],["Classement",u.rank],["Frais",`${u.tuition} €/an`]];
  return (<>
    <Header/>
    <div className="text-white" style={{background:"linear-gradient(160deg,#0F2A43,#0d6b62)"}}>
      <div className="max-w-[1200px] mx-auto px-6 py-9">
        <div className="flex gap-5 items-center flex-wrap">
          <div className="rounded-[15px] grid place-items-center text-white font-display font-extrabold text-2xl border-[3px] border-white/25" style={{width:74,height:74,background:gradient(u.name)}}>{u.short}</div>
          <div className="flex-1">
            <div className="flex gap-2 items-center flex-wrap mb-2"><span className="badge bg-white/15 text-white">{u.flag} {u.country}</span><span className="badge bg-white/15 text-white">{u.type}</span><span className="badge bg-gold-50 text-[#9a6a14]"><Star size={12}/> {u.rating}</span></div>
            <h1 className="text-3xl text-white">{u.name}</h1>
            <div className="flex items-center gap-1.5 text-[#cfe0ee] mt-1.5"><MapPin size={16}/> {u.city} · {u.rank}</div>
          </div>
          <div className="flex gap-2.5"><button className="btn btn-ghost btn-sm"><Heart size={15}/> Favoris</button><Link href="/inscription" className="btn btn-primary"><ArrowRight size={17}/> Candidater</Link></div>
        </div>
      </div>
    </div>
    <div className="max-w-[1200px] mx-auto px-6 py-7 grid md:grid-cols-[1fr_320px] gap-7 items-start">
      <div>
        <h3 className="text-xl mb-3">À propos de l'université</h3>
        <p className="text-slate mb-4 leading-relaxed">{u.name} est une université {u.type.toLowerCase()} reconnue, située à {u.city}. Elle accueille {u.students} étudiants à travers {u.programs} programmes en {u.lang}, et figure au classement {u.rank}. Établissement partenaire d'Educa Conseil.</p>
        <h3 className="text-xl mb-3 mt-6">Programmes disponibles</h3>
        {progs.map(p=>(
          <Link key={p.id} href={`/programme/${p.id}`} className="card p-5 mb-3 flex justify-between items-center">
            <div><div className="flex gap-2 items-center mb-2"><span className="badge bg-teal-50 text-teal-600">{p.level}</span><span className="badge bg-[#EEF1F6] text-slate">{p.domain}</span></div>
              <div className="text-navy font-bold text-[15px]">{p.name}</div>
              <div className="text-muted text-[13px] mt-2 flex gap-4 flex-wrap"><span className="flex items-center gap-1"><Clock size={14}/> {p.duration}</span><span className="flex items-center gap-1"><Globe size={14}/> {p.lang}</span><span className="flex items-center gap-1"><Calendar size={14}/> {p.intake}</span></div></div>
            <div className="text-right"><div className="text-navy font-extrabold text-lg">{p.tuition} €</div><div className="text-muted text-xs">/ an</div></div>
          </Link>
        ))}
      </div>
      <div className="card p-5"><h4 className="mb-4 text-[15px]">Informations clés</h4>
        {info.map(([k,v])=>(<div key={k} className="flex justify-between py-2.5 border-b border-line last:border-0"><span className="text-muted text-[13px]">{k}</span><span className="text-navy font-semibold text-[13.5px]">{v}</span></div>))}
        <Link href="/inscription" className="btn btn-primary w-full justify-center mt-4">Candidater maintenant</Link>
      </div>
    </div>
    <Footer/>
  </>);
}
