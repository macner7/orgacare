# OrgaCare

> Οι γενικοί κανόνες (ρόλοι, Antigravity, Git, τι δεν στέλνεται στο Gemini) είναι στο `../CLAUDE.md`. Εδώ μόνο τα ειδικά για αυτό το project.

## Περιγραφή
- **Πελάτης:** Γιώργος — OrgaCare (βιολογική φροντίδα κήπων & οικοπέδων, Ερμιονίδα Αργολίδας)
- **Τι κάνει:** One-page δίγλωσσο (EL/EN) site παρουσίασης· οι πελάτες ζητούν εκτίμηση μέσω WhatsApp/τηλεφώνου.
- **Status:** σε ανάπτυξη (premium αναβάθμιση)

## Tech stack
- **Τύπος:** static HTML + Tailwind CSS v4 (CLI build) + vanilla JS
- **Βάση δεδομένων:** καμία
- **Hosting / domain:** <εκκρεμεί>
- **GitHub repo:** `macner7/orgacare` (private) — https://github.com/macner7/orgacare

## Πώς τρέχει τοπικά
```
npm install
npm run build        # src/input.css → css/style.min.css (commit-άρεται, για deploy χωρίς build)
npm run watch        # κατά την ανάπτυξη
python3 -m http.server 8000
```

## Conventions
- Περιεχόμενο: ελληνικά (default) + αγγλικά, με `.lang-el` / `.lang-en` spans (main.js εναλλάσσει).
- Φωνή κειμένων: «εμείς» (OrgaCare), ο Γιώργος σε τρίτο πρόσωπο, προς τον πελάτη πληθυντικός ευγενείας.
- Γραμματοσειρές: Commissioner (τίτλοι) + Inter (κείμενο) — **πρέπει** να υποστηρίζουν ελληνικά.
- Εικόνες: βελτιστοποιημένες WebP στο `assets/img/`, πάντα με `width`/`height`· τα πρωτότυπα μένουν στο `assets/`.
- Μετά από αλλαγή σε κλάσεις Tailwind: `npm run build`.

## Deploy
<εκκρεμεί> — ποτέ deploy χωρίς έγκρισή μου.

## Σημειώσεις / εκκρεμότητες
- Όταν οριστεί domain: απόλυτα URLs σε `og:image`, `canonical`, `og:url`, JSON-LD `url`/`image`.
- Όλες οι φωτογραφίες (και του «Γιώργου») είναι AI — να αντικατασταθούν με αληθινές.
- Τα νούμερα του calculator / «έως 60% λιγότερο νερό» δεν έχουν πηγή.
