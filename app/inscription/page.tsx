import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
export default function ConnexionPage() {
  return (
    <div className="flex min-h-screen">
      <div className="flex-1 text-white p-12 flex-col justify-between hidden md:flex relative overflow-hidden" style={{background:"linear-gradient(160deg,#0F2A43,#0d6b62)"}}>
        <div className="flex items-center gap-3 font-display font-extrabold text-lg"><Logo height={40} variant="sidebar" />Educa Conseil</div>
        <div><h1 className="text-3xl text-white max-w-sm mb-3.5">Votre futur campus commence ici.</h1><p className="text-[#cfe0ee] max-w-sm">Recherchez, candidatez et suivez vos admissions — accompagné à chaque étape.</p></div>
        <div className="text-[12.5px] text-[#7c93ad]">© 2026 Educa Conseil</div>
      </div>
      <div className="flex-1 flex items-center justify-center p-10"><div className="w-full max-w-sm">
        <div className="flex justify-end mb-6"><Link href="/connexion" className="text-[13px] text-teal">J’ai déjà un compte</Link></div>
        <h2 className="text-[26px] mb-2">Créer votre compte</h2><p className="text-muted mb-6">Gratuit — pré-évaluation en quelques minutes.</p>
        <label className="label">E-mail</label>
        <div className="relative mt-1.5 mb-4"><Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"/><input className="input pl-10" defaultValue="amira.belhaj@email.com"/></div>
        <label className="label">Mot de passe</label><input type="password" className="input mt-1.5 mb-4" defaultValue="password"/>
        <Link href="/etudiant/dashboard" className="btn btn-primary w-full justify-center">Créer mon compte</Link>
      </div></div>
    </div>
  );
}
