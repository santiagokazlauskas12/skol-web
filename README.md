# SKÅL web — «Nos vemos en la Casona»

Sitio de SKÅL Craft Beer (Italia 460, Las Lomitas, Lomas de Zamora). Astro estático, mobile-first, SEO local y reservas por WhatsApp.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321/skol-web
npm run build    # genera dist/
```

## Qué editar

| Qué | Dónde |
| --- | --- |
| Teléfono, WhatsApp, horarios, redes | `src/data/site.ts` |
| Carta y promociones | `src/data/site.ts` (`menu`, `promos`) |
| Fotos | `src/assets/photos/` (mismo nombre de archivo) |
| Textos de cada sección | `src/components/*.astro` |

Las fotos actuales son ilustrativas (Unsplash License) y la carta y las promos son orientativas:
reemplazalas por fotos reales del bar y por la carta vigente antes del lanzamiento.
`npm run assets` regenera el logo vectorizado, la imagen social y descarga y gradúa las fotos de `scripts/prepare-assets.mjs`.

## Deploy

Cada push a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`).
Para un dominio propio: definí `SITE_URL` y `BASE_PATH=/` en el workflow y agregá `public/CNAME`.
