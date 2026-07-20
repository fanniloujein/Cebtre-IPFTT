"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/store";
import { getNavForRole } from "@/config/nav-config";
import { ROUTES } from "@/constants/routes";

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const currentUser = useAuthStore((s) => s.currentUser);

  const [hasHydrated, setHasHydrated] = React.useState(false);

  React.useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setHasHydrated(true));
    if (useAuthStore.persist.hasHydrated()) setHasHydrated(true);
    return unsub;
  }, []);

  const isAllowed = React.useMemo(() => {
    if (!currentUser) return false;
    if (pathname === ROUTES.dashboard) return true;
    const allowedHrefs = getNavForRole(currentUser.role).flatMap((section) => section.items.map((i) => i.href));
    return allowedHrefs.some((href) => pathname?.startsWith(href));
  }, [currentUser, pathname]);

  React.useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated) {
      router.replace(ROUTES.login);
      return;
    }
    if (!isAllowed) {
      toast.error("Accès non autorisé pour votre rôle");
      router.replace(ROUTES.dashboard);
    }
  }, [hasHydrated, isAuthenticated, isAllowed, router]);

  if (!hasHydrated || !isAuthenticated || !isAllowed) {
    return (
      <div className="flex h-dvh w-full items-center justify-center bg-background">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
