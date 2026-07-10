import { RefreshCw, FileUp, MessageCircle, CreditCard, Send } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"

const events = [
  {
    icon: RefreshCw,
    color: "text-primary bg-primary/10",
    title: "Stage changed to Visa Processing",
    meta: "Karim Benmoussa",
    time: "2h ago",
  },
  {
    icon: FileUp,
    color: "text-success bg-success/10",
    title: "Document passport.pdf uploaded",
    meta: "System",
    time: "5h ago",
  },
  {
    icon: MessageCircle,
    color: "text-success bg-success/10",
    title: "Message sent via WhatsApp",
    meta: "System",
    time: "1d ago",
  },
  {
    icon: CreditCard,
    color: "text-warning-foreground bg-warning/15",
    title: "Payment €1,500 received",
    meta: "System",
    time: "2d ago",
  },
  {
    icon: Send,
    color: "text-[color:var(--chart-5)] bg-chart-5/15",
    title: "Application submitted to KFU",
    meta: "System",
    time: "3d ago",
  },
]

export function ActivityTimeline() {
  return (
    <DashboardCard
      title="Activity Timeline"
      action={<button className="text-xs font-medium text-primary hover:underline">View all</button>}
    >
      <ol className="relative space-y-4 mt-6">
        {events.map((e, i) => (
          <li key={e.title} className="relative flex gap-3">
            {i < events.length - 1 && (
              <span className="absolute left-3.5 top-8 h-[calc(100%-4px)] w-px bg-border" />
            )}
            <span className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full ${e.color}`}>
              <e.icon className="size-3.5" />
            </span>
            <div className="pb-1">
              <p className="text-sm font-medium text-foreground">{e.title}</p>
              <p className="text-xs text-muted-foreground">
                {e.meta} · {e.time}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </DashboardCard>
  )
}
