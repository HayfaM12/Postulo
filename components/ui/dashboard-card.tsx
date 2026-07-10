import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function DashboardCard({
  title,
  action,
  className,
  bodyClassName,
  children,
}: {
  title?: ReactNode
  action?: ReactNode
  className?: string
  bodyClassName?: string
  children: ReactNode
}) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card shadow-sm", className)}>
      {title && (
        <div className="flex items-center justify-between gap-2 px-5 pt-4">
          <h2 className="text-sm font-bold text-foreground">{title}</h2>
          {action}
        </div>
      )}
      <div className={cn("p-5", title && "pt-3", bodyClassName)}>{children}</div>
    </section>
  )
}
