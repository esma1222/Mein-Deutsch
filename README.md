# Mein Deutsch – A1 & A2 study app

A static web app for learning German (A1 and A2) with English and Albanian translations:
lessons, vocabulary, flashcards, grammar, exercises, mock exams and a mistakes list.

## Files

- `index.html` – the app
- `assets/…json` – course data (words, phrases, grammar, tests)
- `_runtime/` – the small React runtime the page runs on
- `config.js` – Supabase URL and publishable key
- `supabase/migrations/` – the database schema
- `manifest.webmanifest`, `sw.js`, `icons/` – the phone app (install to home screen, offline use)

## Running it

Serve the folder with any static web server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk does not work, because the browser blocks the data file.

## On a phone

The layout adapts to phone screens. To install it like an app, open the site on the phone and:

- **iPhone (Safari):** Share → *Add to Home Screen*
- **Android (Chrome):** tap **Install app** on the Home page (or menu ⋮ → *Install app*). On Android the
  installed app shares sign-in with Chrome, so the e-mail sign-in link works there too.

It then opens full screen with its own icon. After the first visit it also works offline
(progress syncs again when the phone is back online). Installing needs the site to be served over HTTPS.

## Progress and sync

Progress is always kept in the browser (`localStorage`). On the Home page a learner can create an
account with e-mail and password and sign in; from then on progress, level and language are also saved
to the `progress` table in Supabase and loaded on any other device. On first sign-in the browser's
progress and the account's progress are merged.

Creating an account sends one confirmation e-mail. Tapping its link confirms the account; after that the
learner signs in with the password in the app, no further e-mails needed.

The `progress` table has row-level security: each signed-in user can only read and write their own row.

### Supabase settings (optional)

In the Supabase dashboard under Authentication → URL Configuration, setting the **Site URL** to the
hosted address (https://mein-deutsch-three.vercel.app) makes the confirmation link open the app instead
of an error page. Sign-in works either way.
