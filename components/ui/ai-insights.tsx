import { Sparkles, ChevronUp, FileText, Send, Clock } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"

const actions = [
  { icon: FileText, label: "Request passport", impact: "High Impact", tone: "high" as const },
  { icon: Send, label: "Send visa approval info", impact: "Medium", tone: "medium" as const },
  { icon: Clock, label: "Follow up in 2 days", impact: "Low", tone: "low" as const },
]

const toneStyles = {
  high: "bg-danger/10 text-danger",
  medium: "bg-warn/15 text-warn",
  low: "bg-surface text-slate",
}

export function AiInsights() {
  return (
    <DashboardCard
      title={
        <span className="flex items-center gap-2">
          AI Insights
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            <Sparkles className="size-3" /> AI
          </span>
        </span>
      }
      action={<ChevronUp className="size-4 text-muted-foreground" />}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Risk Level</span>
          <span className="inline-flex rounded-full bg-warn/20 px-2.5 py-1 text-xs font-semibold text-warn">
            Medium
          </span>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">Next Best Actions</p>
          <ul className="space-y-2">
            {actions.map((a) => (
              <li
                key={a.label}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-secondary/50 px-3 py-2"
              >
                <span className="flex size-7 items-center justify-center rounded-md bg-success/15 text-success">
                  <a.icon className="size-3.5" />
                </span>
                <span className="flex-1 text-sm font-medium text-foreground">{a.label}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneStyles[a.tone]}`}>
                  {a.impact}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600">
          <Sparkles className="size-4" />
          Execute All (3)
        </button>
      </div>
    </DashboardCard>
  )
}
