import { DashboardCard } from "@/components/ui/dashboard-card"

const breakdown = [
  { label: "Documents", value: 20, color: "#0E9F8E" },
  { label: "Communication", value: 18, color: "#3B82C4" },
  { label: "Applications", value: 16, color: "#E2A33B" },
  { label: "Financial", value: 14, color: "#183058" },
  { label: "Engagement", value: 14, color: "#D4574E" },
]

const R = 54
const CIRC = 2 * Math.PI * R
const GAP = 6 // degrees of gap between segments in circumference units
const gapLen = (GAP / 360) * CIRC

export function StudentScore() {
  const total = 100
  let offset = 0

  return (
    <DashboardCard title="Student Score">
      <div className="mt-6 flex items-center gap-6">
        <div className="relative shrink-0">
          <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90" style={{ display: "block" }}>
            <circle cx="70" cy="70" r={R} fill="none" stroke="#E4E9F0" strokeWidth="12" />
            {breakdown.map((seg) => {
              const len = (seg.value / total) * CIRC
              const dash = Math.max(len - gapLen, 0)
              const el = (
                <circle
                  key={seg.label}
                  cx="70"
                  cy="70"
                  r={R}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${CIRC - dash}`}
                  strokeDashoffset={-offset}
                />
              )
              offset += len
              return el
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">82</span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
        </div>

        <ul className="flex-1 space-y-2">
          {breakdown.map((seg) => (
            <li key={seg.label} className="flex items-center gap-2 text-sm">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
              <span className="flex-1 text-muted-foreground">{seg.label}</span>
              <span className="font-semibold text-foreground">{seg.value}/20</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-lg bg-success/10 px-3 py-2 text-xs font-medium text-success">
        Good score! Keep it up
      </div>
    </DashboardCard>
  )
}
