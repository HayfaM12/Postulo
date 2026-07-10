"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const tabs = [
  { label: "Overview" },
  { label: "Documents" },
  { label: "Applications", count: 3 },
  { label: "Messages", count: 23 },
  { label: "Finance" },
  { label: "Tasks", count: 12 },
  { label: "Activity" },
  { label: "Notes" },
]

export function TabsNav() {
  const [active, setActive] = useState("Overview")

  return (
    <div className="border-b border-border">
      <nav className="flex gap-1 overflow-x-auto" aria-label="Profile sections">
        {tabs.map((tab) => {
          const isActive = tab.label === active
          return (
            <button
              key={tab.label}
              onClick={() => setActive(tab.label)}
              className={cn(
                "relative flex items-center gap-1.5 whitespace-nowrap px-3 py-3 text-sm font-medium transition",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold",
                    isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                  )}
                >
                  {tab.count}
                </span>
              )}
              {isActive && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
