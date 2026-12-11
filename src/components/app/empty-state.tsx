import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-dashed bg-card px-8 py-16 text-center shadow-soft"
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-accent text-primary">
        <Icon className="size-6" />
      </div>
      <h2 className="mt-6 font-display text-3xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </motion.div>
  );
}
