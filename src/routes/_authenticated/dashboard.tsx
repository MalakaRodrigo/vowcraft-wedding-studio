import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Vowsmith" },
      { name: "description", content: "Your weddings, guests and deadlines will gather here." },
      { property: "og:title", content: "Dashboard — Vowsmith" },
      { property: "og:description", content: "Your weddings, guests and deadlines will gather here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="mb-8 font-display text-4xl font-semibold">Dashboard</h1>
      <EmptyState icon={Sparkles} title="Your studio is ready" text="Your weddings, guests and deadlines will gather here." />
    </div>
  );
}
