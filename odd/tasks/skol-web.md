# SKÅL web — "Nos vemos en la Casona"

Static marketing site for SKÅL Craft Beer (Italia 460, Las Lomitas). Astro, mobile-first, local SEO, WhatsApp bookings.
Sources: `Brief de Marca_ Skål.pdf` (14 p.) and `Plantillas Skål (1).png` (gold SKÅL logo) from ~/Downloads.

## Specs

- S1 Repo + folder "skol web"; push; deploy.
- S2 "Dirección creativa: Brooklyn Neighborhood Bar. Estética urbana, vintage, rock & chill, rústica y cálida, combinada con diseño editorial contemporáneo. Debe sentirse como un clásico de barrio, con personalidad propia, no como una franquicia."
- S3 "Concepto de marca: «Nos vemos en la Casona». Un bar hecho por amigos, para amigos. El protagonista es el encuentro social, no el producto."
- S4 Identidad visual: "Respetar el logo original." "Paleta nocturna: dorado, negro cálido, verde bosque, naranja óxido y crema." "Tipografías bold, condensadas y de gran tamaño." "Fotografías analógicas, espontáneas, con grano, flash e iluminación cálida." "Texturas sutiles, composiciones asimétricas y elementos gráficos vintage." "Animaciones de scroll fluidas y microinteracciones."
- S5 Estructura: "Hero inmersivo con fotografía o video y el mensaje «Nos vemos en la Casona»." "Historia del bar." "La casona y su patio." "Carta gastronómica, cervezas y tragos." "Promociones." "Cumpleaños y eventos." "Reservas por WhatsApp." "Ubicación y horarios."
- S6 "Priorizar mobile-first, rendimiento, SEO local y conversión a reservas."
- S7 "Evitar plantillas gastronómicas genéricas, exceso de tarjetas, estética gourmet, referencias vikingas literales y minimalismo corporativo."
- S8 "Utilizar el brief de marca y el logo adjuntos como fuente principal de identidad y comunicación."
- S9 "hay algunos errores esteticos. de cosas q se pisan , se solapan , o por colores no se ven. dale unas iteracines"

## Tasks

- [x] T1 S1 scaffold Astro + repo — inline — f128cf1
- [x] T2 S4,S8 assets: traced logo SVG, graded photos, fonts — inline — f128cf1
- [x] T3 S2-S7 sections + design system + animations — inline — f128cf1
- [x] T4 S6 SEO (JSON-LD BarOrPub, OG, sitemap), perf check — inline — QA commit
- [x] T5 S1 GitHub repo, Pages deploy via Actions — inline — f128cf1 (run OK)
- [x] T6 visual QA iterations (mobile + desktop screenshots) — inline — QA commit
- [x] T7 S9 visual polish iterations: overlaps and low-contrast fixes at 360/390/768/1024/1440 — worker — polish commit

## Log

- L1 (user, verbatim): "vamos a crear un nuevo proyecto q se llama skol web crea una carpeta y un repo y despues pushealo y desplegalo […] Diseñar y desarrollar una web para SKÅL Craft Beer, un bar gastronómico ubicado en una casona de Las Lomitas, Lomas de Zamora, fundado en 2016. […] creala y iterala hasta q este temrinada"
- L2 user decisions: deploy GitHub Pages; repo private.
- L3 public data (Facebook/Google listings): tel/WhatsApp +54 9 11 5455-0596, IG @sklcraftbeer, hours Lu-Mi & Do 17:30–01:30, Ju 17:30–02:30, Vi-Sá 17:30–03:30; coords -34.765995,-58.401846. No real photos or menu provided: stock photos (Unsplash License) and indicative menu are placeholders to replace.
- L4 GitHub free plan rejects Pages on private repos (422); user chose: public repo + Pages, ran `gh auth refresh -s workflow`.
- L5 QA: Lighthouse (local preview, mobile) perf 91 / a11y 100 / best-practices 100 / SEO 100; functional check of WhatsApp form, tabs, menu, open status OK; no horizontal overflow at 390/1440.
- L6 (user, verbatim): "biien , la pagina esta ecxelente. hay algunos errores esteticos. de cosas q se pisan , se solapan , o por colores no se ven. dale unas iteracines"
- L7 (user): scroll reveal removed on request ("no que vaya apareciendo todo en el scroll") — commit 6dc0c84; keep it that way.
- L8 (user): real photos from ~/Downloads/FOTOS* replace stock (42d4c04); Historia signature removed and 3-girls photo swapped (78ba106).
- L9 (user, verbatim): "cumple? lo festejamos en skal. la casona donde la gente vive modifica esa parte y estas son las promos 1) Domingo a miércoles 2000 off en hamburguesas 2) domingo y lunes 2x1 fernet 3) martes y miércoles 2x1 gin 4) jueves de chicas 2x1 en fernet y gin 5) viernes y sábado 3000 off en pizza metro y pico y promos en 2000 off copetes y 4000 off copetones"
