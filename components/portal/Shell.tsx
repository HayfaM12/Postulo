"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Bell, Search } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/Avatar";

export type NavItem = { type:"group"; label:string } | { type:"link"; href:string; label:string; icon:React.ReactNode };
export type PortalConfig = { title:string; user:[string,string]; items:NavItem[] };

export function PortalShell({ config, title, sub, children }:{ config:PortalConfig; title:string; sub?:string; children:React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-navy text-[#cdd9e6] shrink-0 flex flex-col sticky top-0 h-screen overflow-y-auto">
        <div className="flex items-center gap-3 text-white font-display font-extrabold text-lg px-5 pt-5 pb-3.5">
          <Logo height={40} variant="sidebar" />
          Educa Conseil
        </div>
        <div className="px-5 pb-1 text-[11px] uppercase tracking-wider text-[#62789a] font-bold font-display">{config.title}</div>
        <nav className="py-2.5 flex-1">
          {config.items.map((it,i)=> it.type==="group"
            ? <div key={i} className="text-[10.5px] tracking-widest uppercase text-[#62789a] px-[22px] pt-4 pb-1.5 font-bold font-display">{it.label}</div>
            : <Link key={i} href={it.href} className={`flex items-center gap-3 px-[22px] py-2.5 text-sm font-medium border-l-[3px] transition ${path===it.href?"bg-teal/15 text-white border-teal":"text-[#b3c2d4] border-transparent hover:bg-white/5 hover:text-white"}`}>{it.icon}<span>{it.label}</span></Link>
          )}
        </nav>
        <div className="px-5 py-4 border-t border-white/10">
          <div className="flex items-center gap-2.5"><Avatar name={config.user[0]} size={38}/>
            <div className="min-w-0"><div className="text-white font-semibold text-[13.5px] font-display truncate">{config.user[0]}</div><div className="text-xs text-[#8ba0b8]">{config.user[1]}</div></div></div>
          <Link href="/" className="flex items-center gap-3 mt-2.5 text-[#b3c2d4] hover:text-white text-sm"><LogOut size={18}/> Quitter</Link>
        </div>
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="h-[66px] bg-white border-b border-line flex items-center justify-between px-7 sticky top-0 z-30">
          <div><div className="font-display font-bold text-[17px] text-navy">{title}</div>{sub && <div className="text-muted text-xs">{sub}</div>}</div>
          <div className="flex items-center gap-2.5">
            <div className="relative w-60 hidden md:block"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"/><input className="input pl-10 py-2" placeholder="Rechercher…"/></div>
            <button className="p-2.5 rounded-[10px] bg-white border border-line text-slate hover:text-teal"><Bell size={18}/></button>
            <Avatar name={config.user[0]} size={34}/>
          </div>
        </div>
        <div className="p-7 flex-1">{children}</div>
      </div>
    </div>
  );
}

export function PageHead({ title, desc, actions }:{ title:string; desc?:string; actions?:React.ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
      <div><h2 className="text-[26px] font-bold text-navy">{title}</h2>{desc && <p className="text-muted mt-2 max-w-xl">{desc}</p>}</div>
      {actions && <div className="flex gap-2.5 items-center flex-wrap">{actions}</div>}
    </div>
  );
}
