import { FicheProspect360 } from "@/components/portal/FicheProspect360";
import { LEADS } from "@/lib/data";

export function generateStaticParams() {
  return LEADS.map((_, i) => ({ id: String(i) }));
}

export default function Page({ params }:{ params:{ id:string } }) {
  const i = Math.max(0, Math.min(LEADS.length-1, parseInt(params.id,10) || 0));
  return <FicheProspect360 i={i} />;
}
