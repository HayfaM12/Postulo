import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { gradient } from "@/lib/utils";
const BLOG = [
  { t:"Étudier en Turquie en 2026 : guide complet des bourses", cat:"Destinations", read:"7 min", date:"02 juin 2026" },
  { t:"Visa étudiant France : les 6 étapes à anticiper", cat:"Visa", read:"5 min", date:"28 mai 2026" },
  { t:"Médecine à l'étranger : comment choisir son université", cat:"Orientation", read:"9 min", date:"21 mai 2026" },
  { t:"Financer ses études : bourses et paiement échelonné", cat:"Financement", read:"6 min", date:"14 mai 2026" },
];
export default function BlogPage() {
  return (<><Header/>
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <span className="text-teal font-display font-bold text-xs tracking-widest uppercase">Ressources</span>
      <h1 className="text-3xl mt-2 mb-2">Le blog Educa Conseil</h1>
      <p className="text-[17px] text-slate mb-8 max-w-xl">Guides destinations, visa, financement et orientation pour réussir votre projet d'études.</p>
      <div className="grid md:grid-cols-3 gap-5">{BLOG.map(b=>(
        <div key={b.t} className="card overflow-hidden cursor-pointer"><div className="h-36" style={{background:gradient(b.t)}}/><div className="p-5"><span className="badge bg-[#EEF1F6] text-slate mb-2">{b.cat}</span><h4 className="text-base leading-snug mb-2.5">{b.t}</h4><div className="text-muted text-xs">{b.read} · {b.date}</div></div></div>
      ))}</div>
    </div>
  <Footer/></>);
}
