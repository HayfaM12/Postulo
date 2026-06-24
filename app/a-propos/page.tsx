import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
const VALS = [["Étudiant d'abord","Chaque décision part de l'intérêt de l'étudiant."],["Vocation panafricaine","Spécialistes des marchés francophones."],["Transparence","Frais clairs, universités vérifiées."],["Innovation","La technologie démultiplie l'accompagnement humain."]];
export default function AboutPage() {
  return (<><Header/>
    <section className="text-white rounded-b-[36px]" style={{background:"linear-gradient(160deg,#0F2A43,#0d6b62)"}}>
      <div className="max-w-[1200px] mx-auto px-6 py-14"><span className="badge bg-white/15 text-[#bfeee6]">Notre mission</span>
        <h1 className="text-4xl md:text-[54px] leading-tight text-white max-w-2xl my-4">Démocratiser l'accès aux études internationales.</h1>
        <p className="text-[17px] text-[#cfe0ee] max-w-xl">Educa Conseil construit le guichet unique digital de la mobilité étudiante francophone.</p></div>
    </section>
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <h2 className="text-[26px] mb-6 text-center">Nos valeurs</h2>
      <div className="grid md:grid-cols-4 gap-5">{VALS.map(([t,d])=>(<div key={t} className="card p-5"><h4 className="text-base mb-2">{t}</h4><p className="text-slate text-[13px]">{d}</p></div>))}</div>
    </div>
  <Footer/></>);
}
