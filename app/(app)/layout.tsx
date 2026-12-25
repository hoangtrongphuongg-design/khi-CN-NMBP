import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { AutoSignOut } from "@/components/auto-sign-out";
import { requireProfile } from "@/lib/auth/current-user";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireProfile();
  if (profile.must_change_password) redirect("/change-password");
  return (
    <>
      <AutoSignOut msLeft={profile.session_ms_left ?? 0} loginUrl="/login?het-phien=1" />
      <AppShell profile={profile}>{children}</AppShell>
    </>
  );
}
