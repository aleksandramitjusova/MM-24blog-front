# MM-24blog-front – primevue

Nuxti blogi frontend. Menüüs on Home, About ja Contact. Iga raamistik on eraldi harus. PrimeVue ja Aura teema registreeritakse failis app/plugins/framework.ts.

## Käivitamine (Node.js 24 LTS)

```bash
git switch primevue
npm install
npm run dev
```

Ava http://localhost:3000. Blogi postituste jaoks käivita eraldi Laravel blogi pordil 8000. API aadressi saab muuta NUXT_PUBLIC_API_BASE muutujaga.

```bash
npm run typecheck
npm run build
```

GitHub Actions kontrollib paigaldamist ja buildi Linuxis. Kui Windows blokeerib Rolldowni native-faili, ei ole vaja turvakaitset välja lülitada.

Dokumentatsioon: https://primevue.dev/configuration/
