# Everyday Gospel sign-up (1M Project)

Static sign-up page for the Everyday Gospel training, Sat Dec 12, 2026, 8 AM–4 PM, ROLW, Muskegon. Free, lunch provided.

- Hosting: any static host (GitHub Pages). All paths are relative, so a custom domain works by adding a `CNAME` file.
- Submissions: FormSubmit.co emails each sign-up to `info@1mproject.org` and CCs `mjohnwwjd@gmail.com` (see `config.js`). Subject: "New Everyday Gospel sign-up". Template: table.
- Activation is per address. The first real submission sends a one-time activation email to EACH inbox. Click "Activate Form" in both before later sign-ups will be delivered.
- 50-seat cap is MANUAL: count sign-ups in the inbox and set `REGISTRATION_FULL: true` in `config.js` when full.
