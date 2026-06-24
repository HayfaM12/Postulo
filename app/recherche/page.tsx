import { Search } from "lucide-react";
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { UniCard } from "@/components/marketing/UniCard";
import { UNIS, DOMAINS, LEVELS } from "@/lib/data";

function FilterGroup({ title, options }:{ title:string; options:string[] }) {
  return (<div className="mb-4"><div className="label mb-2">{title}</div>{options.map(o=>(<label key={o} className="flex items-center gap-2 text-[13px] text-slate py-1 cursor-pointer"><input type="checkbox"/> {o}</label>))}</div>);
}
export default function RecherchePage() {
  return (<>
    <Header/>
    <div className="max-w-[1200px] mx-auto px-6 py-7">
      <div className="bg-white rounded-[18px] p-2 shadow flex gap-2 mb-6">
        <div className="flex-[2] flex items-center gap-2.5 px-3.5 py-2.5 border-r border-line"><Search size={18} className="text-muted"/><input className="w-full outline-none" placeholder="Université, programme, ville…" defaultValue="Informatique"/></div>
        <button className="btn btn-primary"><Search size={17}/> Rechercher</button>
      </div>
      <div className="grid md:grid-cols-[260px_1fr] gap-7 items-start">
        <div className="card p-5 sticky top-24">
          <div className="flex justify-between items-center mb-4"><h4 className="text-[15px]">Filtres</h4><a className="text-[13px] text-teal cursor-pointer">Réinitialiser</a></div>
          <FilterGroup title="Pays" options={["Tunisie","Maroc","Turquie","France","Italie","Sénégal","Russie","Ouzbékistan","Biélorussie","Espagne","Hongrie"]}/>
          <div className="h-px bg-line my-4"/><FilterGroup title="Domaine" options={DOMAINS.slice(0,6)}/>
          <div className="h-px bg-line my-4"/><FilterGroup title="Niveau" options={LEVELS}/>
        </div>
        <div>
          <div className="flex justify-between items-center mb-4"><h2 className="text-xl">{UNIS.length} universités trouvées</h2>
            <select className="input w-auto"><option>Trier : Pertinence</option><option>Frais croissants</option><option>Classement</option></select></div>
          <div className="grid md:grid-cols-3 gap-5">{UNIS.map(u=><UniCard key={u.id} u={u}/>)}</div>
        </div>
      </div>
    </div>
    <Footer/>
  </>);
}
