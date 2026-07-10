import { ArrowRight } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"
import { cn } from "@/lib/utils"

const rows = [
  {
    university: "Kazan Federal University",
    program: "Medicine (MBBS)",
    status: "Accepted" as const,
    deadline: "15 Mar 2024",
    chance: 85,
    bar: "#2B9C6E",
  },
  {
    university: "Moscow State University",
    program: "Computer Science",
    status: "Under Review" as const,
    deadline: "20 Mar 2024",
    chance: 70,
    bar: "#3B82C4",
  },
  {
    university: "Saint Petersburg University",
    program: "Business Admin",
    status: "Submitted" as const,
    deadline: "10 Apr 2024",
    chance: 60,
    bar: "#E2A33B",
  },
]

const statusStyles = {
  Accepted: "bg-success/15 text-success",
  "Under Review": "bg-info/15 text-info",
  Submitted: "bg-gold/15 text-gold",
}

export function ApplicationsTable() {
  return (
    <DashboardCard
      title="Applications (3)"
      action={
        <button className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
          View all applications <ArrowRight className="size-3" />
        </button>
      }
    >
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="pb-2 font-medium">University</th>
              <th className="pb-2 font-medium">Program</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Deadline</th>
              <th className="pb-2 font-medium">Chance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.university}>
                <td className="py-3 pr-3 font-medium text-foreground">{r.university}</td>
                <td className="py-3 pr-3 text-muted-foreground">{r.program}</td>
                <td className="py-3 pr-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2 py-0.5 text-xs font-semibold",
                      statusStyles[r.status],
                    )}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="py-3 pr-3 text-muted-foreground">{r.deadline}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${r.chance}%`, backgroundColor: r.bar }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">{r.chance}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  )
}
