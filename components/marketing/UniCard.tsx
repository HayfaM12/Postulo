import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import { UniLogo } from "@/components/ui/Avatar";
import { gradient } from "@/lib/utils";
import type { Uni } from "@/lib/data";
export function UniCard({ u }: { u: Uni }) {
  return (
    <Link href={`/universite/${u.id}`} className="block bg-white border border-line rounded-xl overflow-hidden transition hover:shadow-lg hover:-translate-y-1">
      <div className="h-24 relative" style={{background:gradient(u.name)}}>
        <span className="absolute top-3 left-3 bg-white/90 rounded-lg px-2.5 py-1 text-xs font-semibold text-navy">{u.flag} {u.country}</span>
        <span className="absolute top-3 right-3 bg-navy text-white rounded-lg px-2.5 py-1 text-[11px] font-bold">{u.rank}</span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3 -mt-10 mb-2.5"><UniLogo name={u.name} short={u.short} size={48}/></div>
        <h4 className="text-base font-bold text-navy mb-1">{u.name}</h4>
        <div className="text-muted text-[13px] flex items-center gap-1.5"><MapPin size={14}/> {u.city}, {u.country}</div>
        <div className="h-px bg-line my-3.5"/>
        <div className="flex justify-between text-[13px]">
          <span className="flex items-center gap-1 text-gold font-semibold"><Star size={14}/> {u.rating}</span>
          <span className="text-muted">{u.programs} programmes</span>
          <span className="text-navy font-bold">{u.tuition} €/an</span>
        </div>
      </div>
    </Link>
  );
}
