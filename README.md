# Gopal Traders: ordering and billing app

One Node server runs everything:

| Address | What it is |
|---|---|
| `/` | Client app. The Android app opens this page. |
| `/admin` | Owner's admin panel (phone or computer browser) |
| `/api/...` | Client API (phone number + 4-digit PIN login) |
| `/api/admin/...` | Admin API (username + password login) |

Data is stored in **Turso**. When no Turso URL is set, it uses a local `local.db` file.

## 1. Run it on your computer

```bash
npm install
cp .env.example .env     # fill in ADMIN_PASSWORD; set SEED_DEMO_CLIENT=1 for a test client
npm run dev
```

- Client app: http://localhost:3000. The demo client is 9000000001 with PIN 1234.
- Admin: http://localhost:3000/admin, with the username and password from `.env`.

On first start the server creates the tables, the 41-product catalogue, the 8 categories and the first admin account.

## 2. Create the Turso database

```bash
turso db create gopal-traders --location aws-ap-south-1
turso db show gopal-traders --url        # → TURSO_DATABASE_URL
turso db tokens create gopal-traders     # → TURSO_AUTH_TOKEN
```

## 3. Deploy on Render

1. Push this folder to a GitHub repo.
2. In Render, choose **New → Blueprint** and pick the repo. It reads `render.yaml`.
3. Fill in `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` and `ADMIN_PASSWORD`. `SESSION_SECRET` is generated automatically.
4. After it's live, open `https://<your-app>.onrender.com/admin`.

**Plan:** use **Starter ($7/month)**, which is always on. The free plan sleeps after 15 minutes without traffic, and the next client then waits about a minute for the app to open.

## 4. Build the Android app

The app is a Capacitor shell that opens your Render address. Changes to the client app go live on the next app open, with no Play Store update needed.

Requirements: Node 22+, Android Studio, JDK 21.

```bash
npm run set-url -- https://<your-app>.onrender.com
npx cap sync android
npx cap open android        # Android Studio opens
```

In Android Studio:
- **Build → Build APK(s)** gives a test APK.
- **Build → Generate Signed App Bundle** gives the `.aab` for the Play Store.

Keep the keystore safe; you need the same one for every update.

**Details:**
- Package id: `com.gopaltraders.app`. Change `appId` in `capacitor.config.json` before the first Play Store upload.
- Target: Android 16 (API 36). Minimum: Android 7 (API 24).
- Icon and splash are already generated from `assets/`. Run `npm run android:icons` after replacing those images.
- Hardware back button: it goes back a screen and exits from Home.

## 5. Daily use (admin)

- **Clients:** Add client → enter name, shop and number. A 4-digit PIN is filled in for you. After saving, use **Send on WhatsApp** to send the login details. **New PIN** resets a forgotten PIN and logs the client out of other phones. Turning off **Can log in and order** pauses the client.
- **Orders:** New → Accept → Ready / Send out → **make bill**.
  - When making the bill you can lower quantities if you packed less; the extra goes back into stock.
  - The bill appears in the client's app straight away.
  - The panel checks for new orders every 15 seconds, beeps, and shows the count in the tab title.
- **New bill:** counter billing. You can:
  - pick a client or bill a walk-in
  - edit the rate on any line
  - add a discount
  - choose Cash, UPI or Credit
- **Credit (udhaar):**
  - Credit bills add to a client's balance. **Record payment** reduces it.
  - Each client page shows a running ledger.
  - Clients see their balance and payments in the app.
- **Products:**
  - Type a stock number and press Enter to save it.
  - Tap the rate to change it.
  - The switch hides an item from clients.
  - **Busy item code** is stored for the stock sync.
- **Settings:** shop details printed on bills, taking orders on or off, delivery charge, minimum order, the three home banners, and the admin password.

## Security notes

- PINs and passwords are hashed with scrypt. 5 wrong tries lock that number for 15 minutes.
- Client logins last 180 days and admin logins 30 days. Changing a PIN or password logs out old sessions.
- Prices and stock are always taken from the database, never from the phone.

## Busy sync (next step)

Each product has a `busy_code` and each client has a `busy_ledger` column, ready for matching.

Once BusyNotify or Busy dealer API access is ready, a scheduled job can:
- pull stock and rates into `products`
- pull client balances into the ledger
- optionally push completed bills into Busy as sales vouchers
"# gopaltraders" 
