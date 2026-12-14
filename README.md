# Mein Deutsch – A1 & A2 study app

A static web app for learning German (A1 and A2) with English and Albanian translations:
lessons, vocabulary, flashcards, grammar, exercises, mock exams and a mistakes list.

## Files

- `index.html` – the app
- `assets/…json` – course data (words, phrases, grammar, tests)
- `_runtime/` – the small React runtime the page runs on
- `config.js` – Supabase URL and publishable key
- `supabase/migrations/` – the database schema

## Running it

Serve the folder with any static web server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk does not work, because the browser blocks the data file.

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
