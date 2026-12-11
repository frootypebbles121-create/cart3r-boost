# CART3R BOOST

A standalone gaming-services marketplace prototype for:
- Fortnite
- Minecraft
- Roblox
- Call of Duty
- Rocket League

## Run locally
Open `index.html` in a browser. No build step is required.

## Deploy as a free static site on Render
1. Create a new **Static Site** in Render.
2. Connect this repository: `frootypebbles121-create/cart3r-boost`.
3. Leave Build Command blank.
4. Set Publish Directory to `.`.
5. Deploy.

## Current functionality
- Responsive marketplace homepage and game filters
- Search and service-type filters
- Sample service cards
- Request forms saved locally in the current browser
- Seller service draft form (not published)

## Important limitations
This is a front-end prototype, not a live multi-user marketplace yet. Requests and drafts are stored only in the visitor's browser using localStorage. There is no shared database, authentication, seller verification, order fulfillment, messaging, escrow, or payment processing. Do not collect passwords or game-account credentials. Any future boosting/coaching service must comply with each game's terms and avoid cheating, account sharing, or unauthorized rank manipulation.

Because the project owner is under 18, a parent or guardian must help with any real business operations, customer data, platform accounts, and payment provider setup.

## Public community chat setup (required before it goes live)
The public chat interface is included, but it needs a Supabase project to store and broadcast messages across visitors.
1. Create a free project at https://supabase.com/.
2. Open the project's **SQL Editor** and run the contents of `supabase-chat-setup.sql`.
3. In Supabase **Project Settings → API**, copy the Project URL and the public anon/publishable key.
4. In `app.js`, replace `PASTE_SUPABASE_PROJECT_URL_HERE` and `PASTE_SUPABASE_ANON_KEY_HERE` with those values.
5. Commit the change to GitHub and wait for Render to redeploy.

Only the public anon/publishable key belongs in the browser; never use a service-role or secret key. This starter chat is public and allows visitors to post without accounts, so it needs active moderation and abuse controls before being opened widely. Do not let users post personal information, passwords, or payment details.