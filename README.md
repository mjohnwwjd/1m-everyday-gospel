# Everyday Gospel sign-up (1M Project)

Static sign-up page for the Everyday Gospel training, Sat Dec 12, 2026, 8 AM–4 PM, ROLW, Muskegon. Free, lunch provided.

- Hosting: any static host (GitHub Pages). All paths are relative, so a custom domain works by adding a `CNAME` file.
- Submissions: FormSubmit.co emails each sign-up to `mjohnwwjd@gmail.com` and CCs `info@1mproject.org` (see `config.js`). Subject: "New Everyday Gospel sign-up". Template: table.
- Activation is per address. The first real submission sends a one-time activation email to EACH inbox. Click "Activate Form" in both before later sign-ups will be delivered.
- 50-seat cap is MANUAL: count sign-ups in the inbox and set `REGISTRATION_FULL: true` in `config.js` when full.
- Invite media: the event poster (`assets/invite-poster.jpg`) shows by default. Set `INVITE_VIDEO` in `config.js` to a site-relative mp4 path when the signup-only voice cut is ready. Do not upload the draft reel that says “comment I’m in.”
- The first screen is a full-viewport navy opener with a large days-left count (America/Detroit, until Saturday, December 12, 2026; 1 day left / Today after that) and the approved 16:9 promo (`assets/everyday-gospel-promo.mp4`). The video has controls and does not autoplay.
