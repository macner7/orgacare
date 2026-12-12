# OrgaCare

> Οι γενικοί κανόνες (ρόλοι, Antigravity, Git, τι δεν στέλνεται στο Gemini) είναι στο `../CLAUDE.md`. Εδώ μόνο τα ειδικά για αυτό το project.

## Περιγραφή
- **Πελάτης:** Γιώργος — OrgaCare (βιολογική φροντίδα κήπων & οικοπέδων, Ερμιονίδα Αργολίδας)
- **Τι κάνει:** One-page δίγλωσσο (EL/EN) site παρουσίασης· οι πελάτες ζητούν εκτίμηση μέσω WhatsApp/τηλεφώνου.
- **Status:** σε ανάπτυξη (premium αναβάθμιση)

## Tech stack
- **Τύπος:** static HTML + Tailwind CSS v4 (CLI build) + vanilla JS
- **Βάση δεδομένων:** καμία
- **Hosting / domain:** https://orgacare.gr (hosting: <εκκρεμεί>)
- **GitHub repo:** `macner7/orgacare` (**public**) — https://github.com/macner7/orgacare

## Πώς τρέχει τοπικά
```
npm install
npm run build        # src/index.html → index.html (EL) + en/index.html (EN), και src/input.css → css/style.min.css
npm run watch:css    # μόνο CSS, κατά την ανάπτυξη
npm run dist         # build + φάκελος dist/ για upload
python3 -m http.server 8000
```

## Conventions
- **Επεξεργάζεσαι ΜΟΝΟ το `src/index.html`.** Τα `index.html` και `en/index.html` είναι generated (`scripts/build-pages.mjs`) — τα ξαναχτίζεις με `npm run build` και τα κάνεις commit.
- Δίγλωσσο source: `.lang-el` / `.lang-en` για στοιχεία, `data-en-<attr>` / `data-en-text` για attributes και κείμενο (placeholder, alt, aria-label, meta content, option).
- Domain: `SITE_URL` στο `scripts/build-pages.mjs` (canonical, hreflang, og, JSON-LD) — τα `robots.txt` / `sitemap.xml` παράγονται από το ίδιο build.
- Το `main.js` διαβάζει τη γλώσσα από `<html lang>`.
- Φωνή κειμένων: «εμείς» (OrgaCare), ο Γιώργος σε τρίτο πρόσωπο, προς τον πελάτη πληθυντικός ευγενείας.
- Γραμματοσειρές: Piazzolla (serif τίτλοι, κλάση `.display`) + Commissioner (UI/κείμενο) — **πρέπει** να υποστηρίζουν ελληνικά.
- Εικόνες: βελτιστοποιημένες WebP στο `assets/img/`, πάντα με `width`/`height`· τα πρωτότυπα μένουν στο `assets/`.
- Μετά από αλλαγή σε κλάσεις Tailwind: `npm run build`.

## Deploy
- `npm run dist` → φάκελος `dist/` με ΜΟΝΟ τα δημόσια αρχεία (σελίδες, css, main.js, εικόνες που χρησιμοποιούνται, robots, sitemap). Ανεβαίνει μόνο το `dist/`.
- Netlify / Cloudflare Pages: build command `npm run dist`, publish directory `dist`.
- Δοκιμαστικό URL πριν το orgacare.gr: `SITE_URL=https://<staging-url> npm run dist` (αλλιώς τα previews/canonical δείχνουν στο orgacare.gr).
- Hosting: <εκκρεμεί> — ποτέ deploy χωρίς έγκρισή μου.

## Σημειώσεις / εκκρεμότητες
- Η φωτογραφία του Γιώργου είναι αληθινή (πρωτότυπο: `src/photos/george-original.jpeg`)· οι υπόλοιπες είναι ακόμα AI — να αντικατασταθούν με αληθινές δουλειές.
- Calculator & «έως 60%»: ο πελάτης αποφάσισε να μείνουν· ενδεικτικά, με γεωπονική εξήγηση στο site.
- Ενότητα «Φροντίδα βίλας» (#care) και «Μιλάτε απευθείας με τον Γιώργο»: να επιβεβαιωθεί με τον Γιώργο ότι τα προσφέρει (φωτο-αναφορά WhatsApp, πρόγραμμα επισκέψεων, εξυπηρέτηση στα αγγλικά).
