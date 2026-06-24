import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
const FAQS = [
  ["Comment fonctionne Educa Conseil ?","Vous recherchez et comparez des universités, créez votre dossier en ligne, et nos conseillers vous accompagnent jusqu'au départ. La mise en relation est gratuite."],
  ["Combien coûte l'accompagnement ?","La recherche et la candidature sont gratuites. Des services premium optionnels sont proposés à tarif transparent."],
  ["Quels documents préparer ?","Passeport, diplômes, relevés, lettre de motivation et traductions selon le pays. La plateforme génère une checklist."],
  ["Puis-je suivre mon dossier ?","Oui, votre tableau de bord affiche le statut en temps réel avec notifications WhatsApp."],
];
export default function FaqPage() {
  return (<><Header/>
    <div className="max-w-[820px] mx-auto px-6 py-10">
      <div className="text-center mb-8"><span className="text-teal font-display font-bold text-xs tracking-widest uppercase">Aide</span><h1 className="text-3xl mt-2">Questions fréquentes</h1></div>
      {FAQS.map(([q,a])=>(<details key={q} className="card mb-3 overflow-hidden"><summary className="px-5 py-4 cursor-pointer font-semibold text-navy text-[15px] list-none">{q}</summary><div className="px-5 pb-5 text-slate leading-relaxed">{a}</div></details>))}
    </div>
  <Footer/></>);
}
