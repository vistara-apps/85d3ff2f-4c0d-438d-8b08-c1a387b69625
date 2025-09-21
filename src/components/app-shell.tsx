"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function AppShell({ className, children, ...props }: AppShellProps) {
  return (
    <div
      className={cn(
        "min-h-screen bg-background text-foreground",
        "max-w-md mx-auto px-4 py-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

