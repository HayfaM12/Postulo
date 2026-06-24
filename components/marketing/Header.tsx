"use client";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
const LINKS = [["/","Accueil"],["/recherche","Universités"],["/blog","Blog"],["/a-propos","À propos"],["/faq","FAQ"],["/contact","Contact"]];
export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6 h-[70px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-display font-extrabold text-[19px] text-navy">
          <Logo height={40} />
          Educa Conseil
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {LINKS.map(([h,l])=>(<Link key={h} href={h} className="font-medium text-slate text-[14.5px] hover:text-teal">{l}</Link>))}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link href="/connexion" className="btn btn-ghost btn-sm">Connexion</Link>
          <Link href="/inscription" className="btn btn-primary btn-sm">Créer un compte</Link>
        </div>
      </div>
    </header>
  );
}
