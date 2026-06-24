import { FicheEnrolled } from "@/components/portal/FicheEnrolled";
import { ENROLLED } from "@/lib/data";

export function generateStaticParams() {
  return ENROLLED.map((_, i) => ({ id: String(i) }));
}

export default function Page({ params }:{ params:{ id:string } }) {
  const i = Math.max(0, Math.min(ENROLLED.length-1, parseInt(params.id,10) || 0));
  return <FicheEnrolled i={i} />;
}
