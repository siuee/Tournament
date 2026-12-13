# Tournament

A full-stack web app for running FIFA tournaments with friends. Create FIFA-style player cards, generate fixtures, preview matches in a broadcast style, and bet on results with live odds.

**Live demo:** [tournament-orcin.vercel.app](https://tournament-orcin.vercel.app)

## Features

- FIFA-style player cards with stats
- 1v1 and 2v2 tournaments with auto-generated fixtures
- Match previews styled after professional soccer broadcasts
- Live betting: odds adjust to player and team form, and bets settle automatically after each fixture
- Ballon d'Or rankings and per-player stats (goals, assists)

## Tech stack

Vite, Tailwind CSS, Firebase (Firestore, Authentication, Storage) and Vercel. The app lives in [`fc-tournament/`](fc-tournament).

## Run it locally

```bash
cd fc-tournament
cp .env.example .env   # add your own Firebase project values
npm install
npm run dev
```

See [`fc-tournament/README.md`](fc-tournament/README.md) for app details.

## Security

Early versions protected deletes with a password checked in the browser, with the default value and hash stored in a publicly readable Firestore document. That design was insecure, so it was replaced with:

- Firebase Authentication for the admin user, with public sign-up disabled
- Firestore and Storage security rules instead of a client-side check
- Removal of the public password hash and the default password
- Public bucket listing disabled

**Known limitation:** the app has no per-user accounts yet, so anyone can still create or update tournaments, players and bets. Planned fix: require sign-in for writes and enable Firebase App Check. Setup steps are in [`fc-tournament/SECURITY_SETUP.md`](fc-tournament/SECURITY_SETUP.md).
