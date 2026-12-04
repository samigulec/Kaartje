# [merk] — uitnodigingen & feestkaarten

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Zustand · Vitest.
Projectrichtlijnen: zie `CLAUDE.md`. Ontwerpbron: `ontwerp-referentie.dc.html`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test
```

- Prijzen (voorlopig): `src/data/pricing.ts` — alles in cent.
- Teksten: `src/i18n/nl.ts` (actief) en `src/i18n/tr.ts` (nog niet gekoppeld).
- Placeholders voor de eigenaar: `src/data/site.ts` (domein, WhatsApp, e-mail) en `[...]` in `nl.ts`.
- Domein: zet `NEXT_PUBLIC_SITE_URL` in `.env.local` (zie `.env.example`); zonder waarde wordt `https://merk.example` gebruikt.
- Routes en URL-parameters: `src/lib/routes.ts`; SEO-teksten: `seo` in `nl.ts`; metadata/JSON-LD: `src/lib/seo.ts`.
