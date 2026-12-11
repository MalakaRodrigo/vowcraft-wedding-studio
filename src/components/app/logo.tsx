import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="flex size-8 items-center justify-center rounded-full bg-gold font-display text-lg font-semibold text-primary-foreground">
        V
      </span>
      <span className="font-display text-2xl font-semibold tracking-wide">Vowsmith</span>
    </Link>
  );
}
