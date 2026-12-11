# Vowcraft Wedding Studio

Build "Vowsmith", a web app for professional wedding planners who manage many weddings at once. (Later we will add animated public wedding invitations at /i/:slug — keep routing ready for that.)
Stack preferences: React + TypeScript + Tailwind + shadcn/ui + client-side routing + TanStack Query + Lovable Cloud (Supabase) for auth/database + Framer Motion.
Brand: ivory background (#FBF8F3), champagne gold accent (#C9A96E), sage secondary (#8FA68E), deep ink text (#2B2A33).
Fonts: "Cormorant Garamond" for display, "Inter" for UI. The look should be elegant and airy, with soft shadows and rounded-2xl cards.
Pages:
- `/` is a marketing landing page: hero "Craft every wedding, beautifully.", feature highlights (guest management, RSVPs, vendors, budget, animated invitations), and a CTA to sign up.
- `/login` uses email + password and magic-link auth.
- Authenticated layout with a sidebar (Dashboard, Weddings, Templates, Settings) and a top bar showing the planner's avatar.
- `/dashboard` is an empty-state placeholder for now.
Mobile responsive, with light theme only for now.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d18c53e9-0876-45e9-bf29-cf9edcc9b9b9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
