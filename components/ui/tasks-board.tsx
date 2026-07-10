import { Plus } from "lucide-react"
import { DashboardCard } from "@/components/ui/dashboard-card"
import { cn } from "@/lib/utils"

type Priority = "High" | "Medium" | "Low"

const priorityStyles: Record<Priority, string> = {
  High: "text-danger",
  Medium: "text-warn",
  Low: "text-slate",
}

const columns = [
  {
    title: "To Do",
    count: 3,
    accent: "bg-slate",
    tasks: [
      { title: "Verify passport", priority: "High" as Priority, date: "Feb 25" },
      { title: "Send admission letter", priority: "Medium" as Priority, date: "Feb 26" },
      { title: "Follow up visa payment", priority: "Medium" as Priority, date: "Feb 27" },
    ],
  },
  {
    title: "In Progress",
    count: 2,
    accent: "bg-warn",
    tasks: [
      { title: "Check medical certificate", priority: "High" as Priority, date: null },
      { title: "Prepare visa invitation", priority: "Medium" as Priority, date: null },
    ],
  },
  {
    title: "Done",
    count: 5,
    accent: "bg-success",
    tasks: [
      { title: "Review documents", priority: null, date: "Feb 20" },
      { title: "Submit application", priority: null, date: "Feb 18" },
      { title: "Initial consultation", priority: null, date: "Feb 15" },
    ],
  },
]

export function TasksBoard() {
  return (
    <DashboardCard title="Tasks Board">
      <div className="grid gap-4 sm:grid-cols-3">
        {columns.map((col) => (
          <div key={col.title} className="mt-2 rounded-xl bg-surface/70 p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span className={cn("size-2 rounded-full", col.accent)} />
                {col.title}
              </span>
              <span className="text-xs font-medium text-muted-foreground">{col.count}</span>
            </div>

            <div className="space-y-2 border">
              {col.tasks.map((task) => (
                <div key={task.title} className="rounded-lg border border-border bg-card p-2.5 shadow-sm">
                  <p
                    className={cn(
                      "text-sm text-foreground",
                      col.title === "Done" && "text-muted-foreground",
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-[11px]">
                    {task.priority ? (
                      <span className={cn("font-medium", priorityStyles[task.priority])}>{task.priority}</span>
                    ) : (
                      <span />
                    )}
                    {task.date && <span className="text-muted-foreground">{task.date}</span>}
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium text-primary transition hover:bg-card">
              <Plus className="size-3.5" /> Add Task
            </button>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
