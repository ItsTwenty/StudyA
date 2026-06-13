import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/layout/Sidebar";
import type { Subscription } from "@/lib/definitions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return (
    <div className="flex min-h-screen">
      <Sidebar
        user={{
          email: user.email,
          full_name: user.user_metadata?.full_name,
        }}
        subscription={subscription as Subscription | null}
      />
      <main className="flex-1 ml-60 min-h-screen bg-surface-100">
        {children}
      </main>
    </div>
  );
}
