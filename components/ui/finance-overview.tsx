import { ChevronDown, ArrowRight } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"

const rows = [
  { label: "Total Fee", value: "€ 3,000", className: "text-foreground" },
  { label: "Paid", value: "€ 1,500", className: "text-success" },
  { label: "Remaining", value: "€ 1,500", className: "text-warning-foreground" },
  { label: "Agent Commission", value: "€ 300", className: "text-foreground" },
  { label: "Agency Profit", value: "€ 800", className: "text-foreground" },
]

const R = 40
const CIRC = 2 * Math.PI * R
const paidPct = 0.5

export function FinanceOverview() {
  return (
    <DashboardCard
      title="Finance Overview"
      action={
        <button className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium text-foreground">
          EUR <ChevronDown className="size-3" />
        </button>
      }
    >
      <div className="mt-6 flex items-center gap-4">
        <ul className="flex-1 space-y-2.5">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{r.label}</span>
              <span className={`font-semibold ${r.className}`}>{r.value}</span>
            </li>
          ))}
        </ul>

        <div className="relative shrink-0">
          <svg width="110" height="110" viewBox="0 0 110 110" className="-rotate-90" style={{ display: "block" }}>
            <circle cx="55" cy="55" r={R} fill="none" stroke="#E4E9F0" strokeWidth="11" />
            <circle
              cx="55"
              cy="55"
              r={R}
              fill="none"
              stroke="#0E9F8E"
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray={`${paidPct * CIRC} ${CIRC}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-foreground">50%</span>
            <span className="text-[10px] text-muted-foreground">Paid</span>
          </div>
        </div>
      </div>

      <button className="mt-8 flex w-full items-center justify-center gap-1 rounded-lg border border-border py-2 text-sm font-medium text-primary transition hover:bg-secondary bg-teal text-white">
        View Transactions <ArrowRight className="size-3.5" />
      </button>
    </DashboardCard>
  )
}
