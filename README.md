# MM-24blog-front – primevue

PrimeVue pakub palju valmis komponente. Menüü on tehtud Menubar komponendiga ja kujundus kasutab Aura teemat.

## Paigaldamine ja käivitamine

```bash
git switch primevue
npm install
npm run dev
```

Ava http://localhost:3000. Menüüs on Home, About ja Contact. Avalehel postituste kuvamiseks käivita Laravel blogi pordil 8000.

Raamistiku ametlik Nuxti moodul registreerib vajaliku Vue plugina automaatselt. app/plugins/framework.ts annab rakendusele raamistiku nime ega dubleeri registreerimist.

Dokumentatsioon: https://primevue.dev/nuxt

Sõltuvuste paigaldamist ja buildi pole veel kohalikult testitud.
