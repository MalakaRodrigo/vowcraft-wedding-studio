import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, MailCheck, Store, Wallet, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/app/logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vowsmith — Craft every wedding, beautifully" },
      {
        name: "description",
        content:
          "The planning studio for professional wedding planners: guests, RSVPs, vendors, budgets and animated invitations for every wedding you run.",
      },
      { property: "og:title", content: "Vowsmith — Craft every wedding, beautifully" },
      {
        property: "og:description",
        content: "Run every wedding you plan from one elegant studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Users, title: "Guest management", text: "Households, plus-ones, tables and dietary notes, kept tidy for every couple." },
  { icon: MailCheck, title: "RSVPs", text: "Collect replies in real time and always know your final headcount." },
  { icon: Store, title: "Vendors", text: "Florists, caterers and musicians, with contracts and contacts in one place." },
  { icon: Wallet, title: "Budget", text: "Track estimates against actuals so no wedding drifts over budget." },
  { icon: Sparkles, title: "Animated invitations", text: "Beautiful invitations each couple can share with a single link." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild className="rounded-full">
            <Link to="/login" search={{ mode: "signup" }}>Get started</Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-20 pt-16 text-center sm:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-medium uppercase tracking-[0.25em] text-secondary"
        >
          For professional wedding planners
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mt-6 font-display text-5xl font-medium leading-[1.05] sm:text-7xl"
        >
          Craft every wedding, <em className="text-primary">beautifully.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground"
        >
          Vowsmith is the calm, elegant studio where you run every wedding on your calendar, from
          the first guest list to the last dance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Button asChild size="lg" className="rounded-full bg-gold px-8 shadow-soft">
            <Link to="/login" search={{ mode: "signup" }}>Start planning free</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-8">
            <Link to="/login">I have an account</Link>
          </Button>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-7 shadow-soft"
            >
              <div className="flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
          <div className="flex flex-col justify-center rounded-2xl bg-secondary p-7 text-secondary-foreground shadow-soft">
            <h3 className="font-display text-3xl font-semibold">Ready when you are.</h3>
            <p className="mt-2 text-sm opacity-90">Set up your studio in under a minute.</p>
            <Button asChild variant="secondary" className="mt-5 w-fit rounded-full bg-card text-foreground hover:bg-card/90">
              <Link to="/login" search={{ mode: "signup" }}>Create your account</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © Vowsmith · Made for those who make weddings happen
      </footer>
    </div>
  );
}
