import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeButton } from "@/shared/ui"
import { Command, Search } from "lucide-react"
import { type FC, type ReactNode } from "react"

export const HeaderSection: FC<{ children?: ReactNode }> = ({ children }) => {

  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-sidebar-border px-6">
      <SidebarTrigger />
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
        <ThemeButton />
        {children}
      </div>
    </header>
  )
}
