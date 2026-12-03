# MM-24blog-front – nuxt-ui

Nuxt UI sobib hästi Nuxtiga ja kasutab Tailwindi. Menüü on tehtud UNavigationMenu abil.

## Paigaldamine ja käivitamine

```bash
git switch nuxt-ui
npm install
npm run dev
```

Ava http://localhost:3000. Menüüs on Home, About ja Contact. Avalehel postituste kuvamiseks käivita Laravel blogi pordil 8000.

Raamistiku ametlik Nuxti moodul registreerib vajaliku Vue plugina automaatselt. app/plugins/framework.ts annab rakendusele raamistiku nime ega dubleeri registreerimist.

Dokumentatsioon: https://ui.nuxt.com/docs/getting-started/installation/nuxt

Sõltuvuste paigaldamist ja buildi pole veel kohalikult testitud.
