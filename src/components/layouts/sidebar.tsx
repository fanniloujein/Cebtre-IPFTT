"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore, useUiStore } from "@/store";
import { ROLES, ROLE_LABELS } from "@/constants/roles";
import { getNavForRole } from "@/config/nav-config";
import { SITE_CONFIG } from "@/config/site-config";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SidebarProps {
  /** Rend le contenu sans le comportement "collapse" (utilisé dans le Sheet mobile). */
  forceExpanded?: boolean;
  onNavigate?: () => void;
}

export function Sidebar({ forceExpanded, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const currentUser = useAuthStore((s) => s.currentUser);
  const currentRole = currentUser?.role ?? ROLES.STUDENT;
  const collapsed = useUiStore((s) => s.sidebarCollapsed) && !forceExpanded;
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  const sections = React.useMemo(() => getNavForRole(currentRole), [currentRole]);

  return (
    <aside
      className={cn(
        "flex h-full flex-col bg-brand-navy text-brand-navy-foreground transition-[width] duration-200",
        collapsed ? "w-[68px]" : "w-64"
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-white/10 px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-yellow text-brand-yellow-foreground">
          <GraduationCap className="h-4 w-4" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold leading-tight">{SITE_CONFIG.name}</span>
            <span className="block truncate text-[10px] leading-tight text-white/50">{SITE_CONFIG.schoolYear}</span>
          </div>
        )}
      </div>

      {!collapsed && currentUser && (
        <div className="mx-3 mt-3 rounded-md bg-white/5 px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wide text-brand-yellow">
          {ROLE_LABELS[currentUser.role]}
        </div>
      )}

      <nav className="flex-1 space-y-4 overflow-y-auto px-2 py-4">
        {sections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-white/40">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname?.startsWith(item.href);
                const Icon = item.icon;
                const link = (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors",
                      isActive
                        ? "bg-brand-yellow text-brand-yellow-foreground font-semibold"
                        : "text-white/75 hover:bg-white/10 hover:text-white",
                      collapsed && "justify-center px-0"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );

                return (
                  <li key={item.href}>
                    {collapsed ? (
                      <Tooltip>
                        <TooltipTrigger asChild>{link}</TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                      </Tooltip>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {!forceExpanded && (
        <div className="border-t border-white/10 p-2">
          <Button
            variant="ghost"
            size="icon"
            className="w-full text-white/70 hover:bg-white/10 hover:text-white"
            onClick={toggleSidebar}
            aria-label={collapsed ? "Déplier le menu" : "Réduire le menu"}
          >
            {collapsed ? (
              <ChevronsRight className="h-4 w-4" />
            ) : (
              <ChevronsLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      )}
    </aside>
  );
}
