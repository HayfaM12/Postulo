import { Logo } from "@/components/ui/Logo";
const COLS: [string,string[]][] = [
  ["Plateforme",["Rechercher","Programmes","Comment ça marche","Tarifs"]],
  ["Étudiants",["Créer un compte","Espace étudiant","Bourses","Visa"]],
  ["Partenaires",["Espace université","Espace agent","Devenir partenaire","API"]],
  ["Entreprise",["À propos","Blog","Contact","Mentions légales"]],
];
export function Footer() {
  return (
    <footer className="bg-navy text-[#aebfd2] mt-16">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-7">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <div className="flex items-center gap-3 text-white font-display font-extrabold text-lg mb-3">
              <Logo height={40} variant="sidebar" />
              Educa Conseil
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#8ba0b8]">Le guichet unique digital de la mobilité étudiante francophone.</p>
          </div>
          {COLS.map(([t,items])=>(
            <div key={t}>
              <div className="text-white font-display font-bold text-sm mb-3.5">{t}</div>
              {items.map(i=>(<div key={i} className="text-[13.5px] mb-2.5 hover:text-white cursor-pointer">{i}</div>))}
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 mt-9 pt-5 text-[12.5px] text-[#7c93ad] flex justify-between flex-wrap gap-2">
          <span>© 2026 Educa Conseil.</span><span>Tunisie · Afrique du Nord · Afrique francophone</span>
        </div>
      </div>
    </footer>
  );
}
