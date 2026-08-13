"use client"

import { Command, Moon, Search, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { type FC, type ReactNode } from "react"

export const HeaderSection: FC<{ children?: ReactNode }> = ({ children }) => {
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-sidebar-border bg-background px-6">
      <button
        type="button"
        className="flex max-w-xs flex-1 items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-1.5 text-sm text-muted-foreground transition-all hover:bg-muted"
      >
        <Search size={14} />
        <span>Search or run command...</span>
        <kbd className="ml-auto flex items-center gap-0.5 text-[10px] text-muted-foreground/50">
          <Command size={9} /> K
        </kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex size-8 items-center justify-center rounded-xl text-foreground/70 transition-all duration-150 ease-linear hover:bg-sidebar-accent hover:text-accent-foreground"
        >
          {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        {children}
      </div>
    </header>
  )
}
