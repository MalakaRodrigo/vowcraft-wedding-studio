import { createFileRoute } from "@tanstack/react-router";
import { LayoutTemplate } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";

export const Route = createFileRoute("/_authenticated/templates")({
  head: () => ({
    meta: [
      { title: "Templates — Vowsmith" },
      { name: "description", content: "Reusable checklists and invitation designs will live here." },
      { property: "og:title", content: "Templates — Vowsmith" },
      { property: "og:description", content: "Reusable checklists and invitation designs will live here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="mb-8 font-display text-4xl font-semibold">Templates</h1>
      <EmptyState icon={LayoutTemplate} title="No templates yet" text="Reusable checklists and invitation designs will live here." />
    </div>
  );
}
