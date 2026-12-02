"use client"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  CheckSquare,
  Code2,
  FolderKanban,
  LayoutDashboard,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { type ComponentType, type FC, type SVGProps } from "react"

type NavIcon = ComponentType<SVGProps<SVGSVGElement>>

const navItems: { icon: NavIcon; label: string; href: string }[] = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: CheckSquare, label: "Tasks", href: "/tasks" },
  { icon: FolderKanban, label: "Projects", href: "/projects" },
  // { icon: FileText, label: "Notes", href: "/notes" },
  // { icon: Calendar, label: "Calendar", href: "/calendar" },
  // { icon: BarChart2, label: "Analytics", href: "/analytics" },
]

export const AppSidebar: FC<React.ComponentProps<typeof Sidebar>> = (props) => {
  const pathname = usePathname()

  return (
    <Sidebar
      collapsible="offcanvas"
      {...props}
    >
      <SidebarHeader>
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="flex size-7 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Code2 className="size-3.5" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
            DevHub
          </span>
          <span className="ml-auto rounded-md bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] text-sidebar-foreground/60">
            v3
          </span>
        </div>
      </SidebarHeader>

      <div className="px-3 mb-2">
        <Separator />
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  render={<a href={item.href} />}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {/* <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === "/settings"}
                render={<a href="/settings" />}
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup> */}
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
