import { TrendingUp } from "lucide-react";
type Props = { icon: React.ReactNode; tone?: "teal"|"navy"|"gold"|"green"|"blue"; value: string; label: string; trend?: string; };
const TONES: Record<string,string> = {
  teal:"bg-teal-50 text-teal-600", navy:"bg-[#E7EDF4] text-navy", gold:"bg-gold-50 text-[#9a6a14]",
  green:"bg-success-50 text-success", blue:"bg-info-50 text-info",
};
export function Stat({ icon, tone="teal", value, label, trend }: Props) {
  return (
    <div className="card p-5">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${TONES[tone]}`}>{icon}</div>
      <div className="font-display font-extrabold text-[28px] text-navy tracking-tight">{value}</div>
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-muted">{label}</span>
        {trend && <span className="text-xs font-semibold text-success inline-flex items-center gap-1"><TrendingUp size={13}/> {trend}</span>}
      </div>
    </div>
  );
}
