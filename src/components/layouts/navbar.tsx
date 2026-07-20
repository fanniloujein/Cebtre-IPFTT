"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Search, Bell, Moon, Sun, LogOut, Settings, UserCircle } from "lucide-react";
import { useAuthStore, useUiStore } from "@/store";
import { ROLE_LABELS } from "@/constants/roles";
import { DEMO_ACCOUNTS } from "@/data/demo-accounts";
import { getInitials } from "@/utils/formatters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/routes";

export function Navbar() {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);
  const setMobileSidebarOpen = useUiStore((s) => s.setMobileSidebarOpen);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!currentUser) return null;

  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4 shadow-[inset_0_2px_0_0_var(--brand-yellow)]">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setMobileSidebarOpen(true)}
        aria-label="Ouvrir le menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Rechercher un étudiant, un professeur..."
          className="pl-8"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Badge variant="secondary" className="mr-1 px-1.5 py-0 text-[10px]">
                Démo
              </Badge>
              {ROLE_LABELS[currentUser.role]}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Changer de compte de démo</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {DEMO_ACCOUNTS.map((account) => (
              <DropdownMenuItem key={account.id} onSelect={() => login(account)}>
                <UserCircle className="h-4 w-4" />
                {ROLE_LABELS[account.role]} — {account.firstName} {account.lastName}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Changer de thème"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {mounted && theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>

        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative" asChild>
          <Link href={ROUTES.notifications}>
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-destructive" />
          </Link>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 rounded-full">
              <Avatar>
                <AvatarFallback>
                  {getInitials(currentUser.firstName, currentUser.lastName)}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="text-sm font-medium">
                {currentUser.firstName} {currentUser.lastName}
              </p>
              <p className="text-xs font-normal text-muted-foreground">
                {currentUser.email}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={ROUTES.settings}>
                <Settings className="h-4 w-4" /> Paramètres
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                logout();
                router.replace(ROUTES.login);
              }}
            >
              <LogOut className="h-4 w-4" /> Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
