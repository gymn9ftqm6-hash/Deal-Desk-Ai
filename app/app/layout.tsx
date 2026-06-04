import { AppShell } from "@/components/app/app-shell";
import { SignOutButton } from "@/components/app/sign-out-button";
import { requireAppUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let userEmail: string | undefined;

  if (isSupabaseConfigured()) {
    const user = await requireAppUser();
    userEmail = user.email;
  }

  return (
    <AppShell
      topRight={
        userEmail ? (
          <div className="hidden items-center gap-3 sm:flex">
            <div className="rounded-full bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">{userEmail}</div>
            <SignOutButton />
          </div>
        ) : undefined
      }
    >
      {children}
    </AppShell>
  );
}
