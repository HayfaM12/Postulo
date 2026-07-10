import { Check, Plane, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { DashboardCard } from "@/components/ui/dashboard-card"

const steps = [
  { label: "Lead", date: "12 Jan", state: "done" as const },
  { label: "Contacted", date: "13 Jan", state: "done" as const },
  { label: "Documents", date: "18 Jan", state: "done" as const },
  { label: "Submitted", date: "02 Feb", state: "done" as const },
  { label: "Accepted", date: "20 Feb", state: "done" as const },
  { label: "Visa", date: "In Progress", state: "current" as const },
  { label: "Enrolled", date: "Pending", state: "upcoming" as const },
]

export function AdmissionPipeline() {
  return (
    <DashboardCard title="Admission Pipeline">
      <div className="mt-12 flex-1 flex items-center justify-between gap-1 overflow-x-auto pb-1">
        {steps.map((step, i) => (
          <div key={step.label} className="relative flex flex-1 flex-col items-center gap-2 min-w-16">
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "absolute left-1/2 top-4 h-0.5 w-full -translate-y-1/2",
                  step.label === "Visa" ? "bg-line" : step.state === "done" ? "bg-success" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-full border-2",
                step.state === "done" && "border-success bg-success text-success-foreground",
                step.label === "Visa" && "border-info bg-info text-white",
                step.label === "Enrolled" && "border-line bg-surface text-slate",
                step.state === "current" && step.label !== "Visa" && "border-primary bg-primary text-primary-foreground",
                step.state === "upcoming" && step.label !== "Enrolled" && "border-border bg-secondary text-muted-foreground",
              )}
            >
              {step.state === "done" && <Check className="size-4" />}
              {step.state === "current" && <Plane className="size-4" />}
              {step.state === "upcoming" && <Lock className="size-3.5" />}
            </span>
            <span
              className={cn(
                "text-center text-xs font-medium",
                step.state === "upcoming" ? "text-muted-foreground" : "text-foreground",
              )}
            >
              {step.label}
            </span>
            <span className="text-center text-[10px] text-muted-foreground">{step.date}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
