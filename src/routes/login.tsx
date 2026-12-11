import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/app/logo";

export const Route = createFileRoute("/login")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): { mode?: "signup" } =>
    s["mode"] === "signup" ? { mode: "signup" } : {},
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "Sign in — Vowsmith" },
      { name: "description", content: "Sign in to your Vowsmith planning studio." },
      { property: "og:title", content: "Sign in — Vowsmith" },
      { property: "og:description", content: "Sign in to your Vowsmith planning studio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(search.mode === "signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onPassword(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    if (isSignup) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/dashboard` },
      });
      setBusy(false);
      if (error) return void toast.error(error.message);
      if (data.session) return void navigate({ to: "/dashboard" });
      setSentTo(email);
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return void toast.error(error.message);
    await navigate({ to: "/dashboard" });
  }

  async function onMagic(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    setBusy(false);
    if (error) return void toast.error(error.message);
    setSentTo(email);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mb-8">
        <Logo />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-soft"
      >
        {sentTo ? (
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold">Check your inbox</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              We sent a link to <span className="font-medium text-foreground">{sentTo}</span>.
              Open it to continue to your studio.
            </p>
            <Button variant="ghost" className="mt-6" onClick={() => setSentTo(null)}>
              Use a different email
            </Button>
          </div>
        ) : (
          <>
            <h1 className="text-center font-display text-3xl font-semibold">
              {isSignup ? "Create your studio" : "Welcome back"}
            </h1>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              {isSignup ? "Start planning weddings beautifully." : "Sign in to continue planning."}
            </p>
            <Tabs defaultValue="password" className="mt-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="magic">Magic link</TabsTrigger>
              </TabsList>
              <TabsContent value="password">
                <form onSubmit={onPassword} className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <Button type="submit" disabled={busy} className="w-full rounded-full">
                    {isSignup ? "Create account" : "Sign in"}
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="magic">
                <form onSubmit={onMagic} className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="magic-email">Email</Label>
                    <Input id="magic-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <Button type="submit" disabled={busy} className="w-full rounded-full">
                    Email me a sign-in link
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isSignup ? "Already have an account?" : "New to Vowsmith?"}{" "}
              <button type="button" className="font-medium text-primary underline-offset-4 hover:underline" onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? "Sign in" : "Create an account"}
              </button>
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
