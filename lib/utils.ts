import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Dégradé déterministe à partir d'une chaîne (avatars/logos sans image externe). */
const GRADS: [string, string][] = [
  ["#0F2A43","#0E9F8E"],["#1E4870","#3AAFA9"],["#7A3E8E","#C77D2E"],["#1C5D8C","#2BB3A3"],
  ["#2E5266","#6E8898"],["#143A5E","#0C8A7B"],["#0B6E4F","#3FC58F"],["#22577A","#38A3A5"],
];
export function gradient(s: string) {
  let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  const g = GRADS[h % GRADS.length];
  return `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
}
export function initials(s: string) {
  return s.split(/[\s'-]/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
export function money(n: number) { return new Intl.NumberFormat("fr-FR").format(n); }
export const STATUS_STYLE: Record<string, string> = {
  "Soumise": "bg-info-50 text-info", "Acceptée": "bg-success-50 text-success",
  "En attente": "bg-warn-50 text-[#a9711d]", "Documents en attente": "bg-warn-50 text-[#a9711d]",
  "Validé": "bg-success-50 text-success", "Payé": "bg-success-50 text-success",
  "Manquant": "bg-danger-50 text-danger", "À examiner": "bg-info-50 text-info",
  "Nouveau": "bg-[#EEF1F6] text-slate",
};
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
