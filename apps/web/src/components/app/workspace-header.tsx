"use client";

import { usePathname } from "next/navigation";

import {
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function WorkspaceHeader() {
  const pathname = usePathname();

  const currentPage = pathname.startsWith("/app/talk")
    ? "Talk to Pendo"
    : pathname.startsWith("/app/live")
      ? "Pendo LIVE"
      : "Overview";

  return (
    <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-3 border-b border-border/70 bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-6">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-5" />
      <div className="flex min-w-0 items-center gap-2 text-sm">
        <span className="text-muted-foreground">Workspace</span>
        <span className="text-muted-foreground">/</span>
        <span className="truncate font-medium">{currentPage}</span>
      </div>
      <div className="ml-auto">
        <ThemeSwitcher />
      </div>
    </header>
  );
}
