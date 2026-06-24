import Link from "next/link";
import { Calendar, Clock, Globe, Users, CheckCircle2, ArrowRight, Heart } from "lucide-react";
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { UniLogo } from "@/components/ui/Avatar";
import { PROGRAMS, uniById } from "@/lib/data";
export function generateStaticParams(){ return PROGRAMS.map(p=>({ id:p.id })); }
export default function ProgPage({ params }:{ params:{ id:string } }) {
  const p = PROGRAMS.find(x=>x.id===params.id) ?? PROGRAMS[0];
  const u = uniById(p.uniId)!;
  const req = [`Diplôme : ${p.level==="Master"?"Licence (Bac+3)":p.level==="Doctorat"?"Master (Bac+5)":"Baccalauréat"}`,`Langue : ${p.lang} (B2 minimum)`,"Relevés de notes des 3 dernières années","Lettre de motivation","Passeport valide"];
  const facts: [React.ReactNode,string,string][] = [[<Calendar size={20} key="c"/>,"Rentrée",p.intake],[<Clock size={20} key="d"/>,"Durée",p.duration],[<Globe size={20} key="l"/>,"Langue",p.lang],[<Users size={20} key="s"/>,"Places",String(p.seats)]];
  return (<><Header/>
    <div className="max-w-[1200px] mx-auto px-6 py-7 grid md:grid-cols-[1fr_320px] gap-7 items-start">
      <div>
        <div className="card p-5 mb-6"><div className="flex gap-2 items-center mb-3"><span className="badge bg-teal-50 text-teal-600">{p.level}</span><span className="badge bg-[#EEF1F6] text-slate">{p.domain}</span></div>
          <h1 className="text-3xl mb-2">{p.name}</h1>
          <Link href={`/universite/${u.id}`} className="flex items-center gap-3"><UniLogo name={u.name} short={u.short} size={30}/><span className="text-navy font-semibold">{u.name}</span><span className="text-muted text-[13px]">{u.flag} {u.city}</span></Link>
        </div>
        <div className="grid grid-cols-4 gap-3 mb-6">{facts.map(([ic,l,v])=>(<div key={l} className="card p-4 text-center"><div className="text-teal mb-1.5 flex justify-center">{ic}</div><div className="text-muted text-xs">{l}</div><div className="text-navy font-bold mt-0.5">{v}</div></div>))}</div>
        <div className="card p-5"><h3 className="text-xl mb-4">Conditions d'admission</h3>{req.map(r=>(<div key={r} className="flex gap-2.5 items-center mb-3"><span className="text-success"><CheckCircle2 size={18}/></span><span className="text-slate">{r}</span></div>))}</div>
      </div>
      <div className="card p-5"><div className="text-center mb-4"><div className="text-navy font-extrabold text-3xl">{p.tuition} €</div><div className="text-muted">frais / an</div></div>
        <Link href="/inscription" className="btn btn-primary w-full justify-center mb-2"><ArrowRight size={17}/> Candidater</Link>
        <button className="btn btn-ghost w-full justify-center"><Heart size={15}/> Favoris</button>
      </div>
    </div>
  <Footer/></>);
}
