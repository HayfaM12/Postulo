import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { Phone, Mail, MessageCircle, MapPin, Send } from "lucide-react";
const C = [[<Phone size={18} key="p"/>,"Téléphone","+216 70 000 000"],[<Mail size={18} key="m"/>,"E-mail","contact@educaconseil.com"],[<MessageCircle size={18} key="w"/>,"WhatsApp","+216 50 000 000"],[<MapPin size={18} key="l"/>,"Bureau","Lac 2, Tunis, Tunisie"]];
export default function ContactPage() {
  return (<><Header/>
    <div className="max-w-[1200px] mx-auto px-6 py-10 grid md:grid-cols-2 gap-10 items-start">
      <div><span className="text-teal font-display font-bold text-xs tracking-widest uppercase">Contact</span>
        <h1 className="text-3xl mt-2 mb-3">Parlons de votre projet</h1>
        <p className="text-[17px] text-slate mb-6">Une question sur une université ou votre dossier ? Réponse sous 24 h.</p>
        {C.map(([ic,t,v])=>(<div key={t as string} className="flex gap-3 items-center mb-4"><div className="w-[38px] h-[38px] rounded-[11px] bg-teal-50 text-teal-600 grid place-items-center">{ic}</div><div><div className="text-muted text-xs">{t}</div><div className="text-navy font-semibold">{v}</div></div></div>))}
      </div>
      <div className="card p-5"><h3 className="text-xl mb-4">Envoyez-nous un message</h3>
        <label className="label">E-mail</label><input className="input mt-1.5 mb-4" placeholder="vous@email.com"/>
        <label className="label">Message</label><textarea className="input mt-1.5 mb-4 min-h-24" placeholder="Votre message…"/>
        <button className="btn btn-primary w-full justify-center"><Send size={16}/> Envoyer</button>
      </div>
    </div>
  <Footer/></>);
}
