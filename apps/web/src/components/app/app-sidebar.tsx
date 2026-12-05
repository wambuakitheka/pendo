"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AudioLines,
  LayoutDashboard,
  Radio,
  Settings2,
  Sparkles,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-3 px-1 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#24212b] font-serif text-2xl text-[#f5f3ef]">
            p
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block text-base font-semibold tracking-tight">
              pendo<span className="text-[#8273ad]">.</span>
            </span>
            <span className="block text-xs text-muted-foreground">
              Your AI personality
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/app"}
                tooltip="Overview"
              >
                <Link href="/app">
                  <LayoutDashboard />
                  <span>Overview</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith("/app/talk")}
                tooltip="Talk to Pendo"
              >
                <Link href="/app/talk">
                  <AudioLines />
                  <span>Talk to Pendo</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton
                disabled
                tooltip="Pendo LIVE — coming soon"
              >
                <Radio />
                <span>Pendo LIVE</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Preferences</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                disabled
                tooltip="Settings — coming soon"
              >
                <Settings2 />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-1">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e8e1f1] text-[#51475f]">
            <Sparkles className="size-4" />
          </span>
          <span className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <span className="block whitespace-normal text-xs font-medium leading-tight">
              Created by WambuLabs
            </span>
            <span className="mt-1 block truncate text-xs text-muted-foreground">
              Pendo preview workspace
            </span>
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

