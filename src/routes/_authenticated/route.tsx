import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app/app-shell";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/login" });
    return { user: { id: data.user.id, email: data.user.email ?? "", avatarUrl: readAvatar(data.user.user_metadata) } };
  },
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

function readAvatar(meta: Record<string, unknown>): string | null {
  const v = meta["avatar_url"];
  return typeof v === "string" ? v : null;
}
