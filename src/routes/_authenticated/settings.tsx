import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Vowsmith" },
      { name: "description", content: "Studio and account preferences are coming soon." },
      { property: "og:title", content: "Settings — Vowsmith" },
      { property: "og:description", content: "Studio and account preferences are coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="mb-8 font-display text-4xl font-semibold">Settings</h1>
      <EmptyState icon={Settings} title="Settings" text="Studio and account preferences are coming soon." />
    </div>
  );
}
