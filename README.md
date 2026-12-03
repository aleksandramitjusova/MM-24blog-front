# MM-24blog-front

Nuxti õppeprojekt õpetaja [mm24blog-front](https://github.com/Kasparsu/mm24blog-front) eeskujul. Avaleht kasutab eraldi Laravel blogi API-t. About ja Contact on lisatud menüü katsetamiseks.

## Käivitamine

```bash
npm install
npm run dev
```

Ava http://localhost:3000. Käivita Laravel blogi eraldi terminalis pordil 8000. Vajadusel määra `NUXT_PUBLIC_API_BASE` keskkonnamuutujaga API aadress. Kui API ei tööta, näitab avaleht veateadet.

## Harud

- nuxt-ui: Tailwind CSS ja Nuxt UI.
- vuetify: Material Design.
- primevue: Aura teema.

Iga haru kasutab ainult ühte komponendiraamistikku. Vaheta haru, käivita npm install ja npm run dev.

Sõltuvused tuleb paigaldada kohalikus keskkonnas; lukufaili ega käivitustesti pole veel tehtud.
