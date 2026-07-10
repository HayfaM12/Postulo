import { CheckCircle2, Circle, Clock, AlertTriangle } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"

const docs = [
  { label: "Passport", status: "Completed" as const },
  { label: "National ID", status: "Completed" as const },
  { label: "High School Diploma", status: "Completed" as const },
  { label: "Transcript", status: "Pending" as const },
  { label: "Language Certificate", status: "Missing" as const },
  { label: "Passport Photo", status: "Completed" as const },
  { label: "Medical Certificate", status: "Missing" as const },
]

function StatusRow({ label, status }: { label: string; status: "Completed" | "Pending" | "Missing" }) {
  const config = {
    Completed: {
      icon: CheckCircle2,
      iconClass: "text-success",
      textClass: "text-success",
      badgeClass: "bg-success/10 text-success",
    },
    Pending: {
      icon: Clock,
      iconClass: "text-warn",
      textClass: "text-warn",
      badgeClass: "bg-warn/10 text-warn",
    },
    Missing: {
      icon: AlertTriangle,
      iconClass: "text-danger",
      textClass: "text-danger",
      badgeClass: "bg-danger/10 text-danger",
    },
  }[status]

  return (
    <li className="flex items-center gap-2.5 py-1.5">
      <config.icon className={`size-4 ${config.iconClass}`} />
      <span className="flex-1 text-sm text-foreground">{label}</span>
      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${config.badgeClass}`}>{status}</span>
    </li>
  )
}

export function DocumentsChecklist() {
  const completed = docs.filter((d) => d.status === "Completed").length

  return (
    <DashboardCard
      title="Documents Checklist"
      action={<span className="text-xs font-medium text-muted-foreground">{completed}/{docs.length} Completed</span>}
    >
      <ul className="divide-y divide-border mt-4">
        {docs.map((d) => (
          <StatusRow key={d.label} {...d} />
        ))}
      </ul>
    </DashboardCard>
  )
}
