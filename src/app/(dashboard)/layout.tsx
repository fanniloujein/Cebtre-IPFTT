import { AppShell } from "@/components/layouts/app-shell";
import { RouteGuard } from "@/components/layouts/route-guard";

export default function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard>
      <AppShell>{children}</AppShell>
    </RouteGuard>
  );
}
