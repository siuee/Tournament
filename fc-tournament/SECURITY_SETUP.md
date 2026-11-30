# Security setup (one-time, manual steps)

This change replaces the browser-side delete password (default `root`, stored in a
publicly readable Firestore document) with Firebase Authentication plus security rules.
The code does nothing useful until you complete these steps, in this order.

1. **Create the admin user.** Firebase console -> Authentication -> Sign-in method ->
   enable *Email/Password*. Then Users -> Add user: use a dedicated alias address and a
   long unique password (not `root`). Copy the user's **UID**.
2. **Disable public sign-ups.** Authentication -> Settings -> User actions -> turn off
   *Enable create (sign-up)*. Otherwise anyone with the public API key could create an account.
3. **Set the admin email in Vercel.** Project -> Settings -> Environment Variables:
   `VITE_ADMIN_EMAIL` = the address from step 1. Redeploy.
4. **Put the UID in the rules.** In `firestore.rules`, replace `REPLACE_WITH_ADMIN_UID`.
5. **Deploy the rules.**
   ```
   npm i -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules,storage
   ```
   (Run from this folder. Or paste each file into console -> Rules.)
6. **Delete the legacy document** `admin/security` in Firestore (it holds the old hash).
7. **Merge this PR / redeploy** and test: deleting a player should now ask for the new password.

## What this does and doesn't fix
- Fixes: public read of the password hash, the default `root` password, client-side
  password check, and anonymous deletes. Public bucket listing is also disabled.
- Does not fix: anyone can still create/update tournaments, players and bets, because the app
  has no user accounts. To close that, require sign-in for writes and enable Firebase App Check.
