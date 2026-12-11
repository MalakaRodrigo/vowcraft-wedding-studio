import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";

export const Route = createFileRoute("/_authenticated/weddings")({
  head: () => ({
    meta: [
      { title: "Weddings — Vowsmith" },
      { name: "description", content: "Every wedding you plan will be listed here." },
      { property: "og:title", content: "Weddings — Vowsmith" },
      { property: "og:description", content: "Every wedding you plan will be listed here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="mb-8 font-display text-4xl font-semibold">Weddings</h1>
      <EmptyState icon={Heart} title="No weddings yet" text="Every wedding you plan will be listed here." />
    </div>
  );
}
