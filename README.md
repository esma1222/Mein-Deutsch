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

Progress is always kept in the browser (`localStorage`). On the Home page a learner can sign in with an
e-mail link; from then on progress, level and language are also saved to the `progress` table in
Supabase and loaded on any other device. On first sign-in the browser's progress and the account's
progress are merged.

The `progress` table has row-level security: each signed-in user can only read and write their own row.

### Supabase settings to check

In the Supabase dashboard under Authentication → URL Configuration, set the **Site URL** to the address
where the app is hosted, and add that address (and `http://localhost:8000` for local testing) to
**Redirect URLs**. Otherwise the sign-in link in the e-mail will point to the wrong place.

On an iPhone the installed app and Safari keep separate storage, so a sign-in link opened from the
e-mail signs in Safari, not the installed app. For that case the app also accepts the 6-digit code from
the e-mail. Supabase only puts the code in the e-mail if the template asks for it: under
Authentication → Emails → **Magic Link**, add a line such as `Your code: {{ .Token }}` to the template.
