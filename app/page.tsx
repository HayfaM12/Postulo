import Link from "next/link";
import { Search, Globe, BookOpen, GraduationCap, ArrowRight, FileText, Sparkles } from "lucide-react";
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { UniCard } from "@/components/marketing/UniCard";
import { UNIS, DOMAINS, LEVELS } from "@/lib/data";

const STATS = [["12 000+","Étudiants accompagnés"],["450+","Universités partenaires"],["28","Pays de destination"],["94%","Taux d'admission"]];
const STEPS = [["search","1 · Cherchez","Filtrez par pays, domaine, niveau et budget parmi 450+ universités vérifiées."],["file","2 · Candidatez","Créez votre dossier une fois, postulez à plusieurs programmes, suivez chaque statut."],["cap","3 · Partez","Admission, paiement, visa et logement — accompagnés jusqu'au bout."]];

export default function HomePage() {
  return (
    <>
      <Header/>
      <section className="relative text-white overflow-hidden rounded-b-[36px]" style={{background:"linear-gradient(160deg,#0F2A43 0%,#143a5e 55%,#0d6b62 130%)"}}>
        <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20 relative">
          <span className="badge bg-white/15 text-[#bfeee6]"><Sparkles size={14}/> Plateforme d'orientation &amp; d'admission</span>
          <h1 className="text-4xl md:text-[54px] leading-[1.05] tracking-tight text-white max-w-3xl mt-4 mb-4">Trouvez, comparez et candidatez à votre université à l'étranger.</h1>
          <p className="text-[17px] text-[#cfe0ee] max-w-xl mb-7">Le guichet unique des étudiants francophones — de la recherche de programme jusqu'à votre arrivée sur le campus.</p>
          <div className="bg-white rounded-[18px] p-2 shadow-lg flex flex-col md:flex-row gap-2 max-w-3xl">
            <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 border-b md:border-b-0 md:border-r border-line"><Globe size={18} className="text-muted"/><select className="w-full outline-none text-ink font-medium bg-transparent"><option>Pays</option><option>Tunisie</option><option>Turquie</option><option>France</option><option>Italie</option><option>Russie</option><option>Ouzbékistan</option><option>Biélorussie</option><option>Espagne</option><option>Hongrie</option></select></div>
            <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 border-b md:border-b-0 md:border-r border-line"><BookOpen size={18} className="text-muted"/><select className="w-full outline-none text-ink font-medium bg-transparent"><option>Domaine</option>{DOMAINS.map(d=><option key={d}>{d}</option>)}</select></div>
            <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 border-b md:border-b-0 md:border-r border-line"><GraduationCap size={18} className="text-muted"/><select className="w-full outline-none text-ink font-medium bg-transparent"><option>Niveau</option>{LEVELS.map(l=><option key={l}>{l}</option>)}</select></div>
            <Link href="/recherche" className="btn btn-primary justify-center"><Search size={17}/> Rechercher</Link>
          </div>
          <div className="flex gap-6 flex-wrap mt-8">{STATS.map(([v,l])=>(<div key={l}><div className="font-display font-extrabold text-[26px]">{v}</div><div className="text-[13px] text-[#9fc4d4]">{l}</div></div>))}</div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 pt-14">
        <div className="flex justify-between items-center mb-6"><div><span className="text-teal font-display font-bold text-xs tracking-widest uppercase">Sélection</span><h2 className="text-[26px] mt-2">Universités populaires</h2></div><Link href="/recherche" className="btn btn-ghost btn-sm">Voir tout <ArrowRight size={15}/></Link></div>
        <div className="grid md:grid-cols-4 gap-5">{UNIS.slice(0,8).map(u=><UniCard key={u.id} u={u}/>)}</div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">{STEPS.map(([ic,t,d])=>(
          <div key={t} className="card p-5"><div className="w-14 h-14 rounded-[15px] grid place-items-center text-white text-2xl mb-4" style={{background:"linear-gradient(135deg,#0F2A43,#0E9F8E)"}}>{ic==="search"?<Search/>:ic==="file"?<FileText/>:<GraduationCap/>}</div><h4 className="text-[17px] mb-2">{t}</h4><p className="text-slate">{d}</p></div>
        ))}</div>

        <div className="card mt-8 text-center p-11 text-white border-none" style={{background:"#0F2A43"}}>
          <h2 className="text-[26px] text-white">Prêt à construire votre projet d'études ?</h2>
          <p className="text-[17px] text-[#bcd0e0] max-w-md mx-auto mt-2.5 mb-5">Créez votre compte gratuit et obtenez une pré-évaluation en quelques minutes.</p>
          <Link href="/inscription" className="btn btn-primary inline-flex"><ArrowRight size={17}/> Démarrer gratuitement</Link>
        </div>
      </div>
      <Footer/>
    </>
  );
}
