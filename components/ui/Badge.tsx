import { STATUS_STYLE } from "@/lib/utils";
export function StatusBadge({ status }: { status: string }) {
  return <span className={`badge ${STATUS_STYLE[status] ?? "bg-[#EEF1F6] text-slate"}`}>{status}</span>;
}
