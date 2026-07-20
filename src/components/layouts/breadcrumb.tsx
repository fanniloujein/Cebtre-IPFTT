"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { NAV_SECTIONS } from "@/config/nav-config";
import { ROUTES } from "@/constants/routes";

function findLabel(href: string): string | undefined {
  for (const section of NAV_SECTIONS) {
    const item = section.items.find((i) => i.href === href);
    if (item) return item.label;
  }
  return undefined;
}

export function Breadcrumb() {
  const pathname = usePathname() ?? "";
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const rootHref = `/${segments[0]}`;
  const rootLabel = findLabel(rootHref) ?? segments[0];
  const rest = segments.slice(1);

  return (
    <nav aria-label="Fil d'ariane" className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <Link href={ROUTES.dashboard} className="flex items-center hover:text-foreground">
        <Home className="h-3.5 w-3.5" />
      </Link>
      <ChevronRight className="h-3.5 w-3.5" />
      <Link href={rootHref} className="hover:text-foreground">
        {rootLabel}
      </Link>
      {rest.map((seg, i) => (
        <React.Fragment key={seg}>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className={i === rest.length - 1 ? "text-foreground" : ""}>
            {decodeURIComponent(seg)}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}
