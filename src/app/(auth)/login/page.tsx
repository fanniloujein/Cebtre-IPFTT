"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/store";
import { DEMO_ACCOUNTS, findDemoAccount, type DemoAccount } from "@/data/demo-accounts";
import { ROLE_LABELS } from "@/constants/roles";
import { SITE_CONFIG } from "@/config/site-config";
import { ROUTES } from "@/constants/routes";
import { getInitials } from "@/utils/formatters";

const loginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});
type LoginSchema = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  React.useEffect(() => {
    if (isAuthenticated) router.replace(ROUTES.dashboard);
  }, [isAuthenticated, router]);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function signIn(account: DemoAccount) {
    login(account);
    toast.success(`Connecté en tant que ${account.firstName} ${account.lastName}`);
    router.replace(ROUTES.dashboard);
  }

  const onSubmit = (values: LoginSchema) => {
    const account = findDemoAccount(values.email, values.password);
    if (!account) {
      toast.error("Email ou mot de passe incorrect");
      return;
    }
    signIn(account);
  };

  function fillDemo(account: DemoAccount) {
    setValue("email", account.email);
    setValue("password", account.password);
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary/40 p-4">
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card className="order-2 lg:order-1">
          <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <GraduationCap className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-medium">{SITE_CONFIG.name}</p>
                <p className="text-xs text-muted-foreground">Plateforme de gestion interne</p>
              </div>
            </div>

            <div>
              <h1 className="text-lg font-semibold">Connexion</h1>
              <p className="text-sm text-muted-foreground">Accédez à votre espace selon votre rôle.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="vous@centre-formation.tn" {...register("email")} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Mot de passe</Label>
                <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full">
                <LogIn className="h-4 w-4" /> Se connecter
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">
              Authentification simulée (Mock) — pas encore de Backend. Mot de passe de démo pour tous les comptes : <code className="rounded bg-secondary px-1 py-0.5">demo1234</code>
            </p>
          </CardContent>
        </Card>

        <div className="order-1 lg:order-2">
          <p className="mb-3 text-sm font-medium text-foreground">Comptes de démonstration</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.id}
                onClick={() => fillDemo(account)}
                onDoubleClick={() => signIn(account)}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium">
                  {getInitials(account.firstName, account.lastName)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{ROLE_LABELS[account.role]}</p>
                  <p className="truncate text-xs text-muted-foreground">{account.email}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Clique pour remplir le formulaire, double-clique pour te connecter directement.
          </p>
        </div>
      </div>
    </div>
  );
}
