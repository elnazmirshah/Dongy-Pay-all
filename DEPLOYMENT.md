# DongyPay deployment

The marketing website (website, Next.js) and original payment demo (demo, TanStack Start / Nitro) are independent applications. Deploy each from main as a separate Vercel project, with its own Root Directory. Use the framework default output directory.

## Connect the demo

1. Deploy demo with the TanStack Start framework and configure its own dedicated demo Supabase database using demo/.env.example. Apply the demo migrations and deploy the bill-actions Edge Function only in the demo database. Verify the simulated payment flow before public use.
2. Open and verify the resulting public HTTPS demo URL.
3. In the website Vercel project set DEMO_APP_URL to the verified demo app URL, then redeploy.
4. The Try Demo navigation button opens /demo, which redirects to the independent demo app. If its URL is not configured, /demo returns HTTP 503; it never opens a calculator or homepage demo.

The homepage hero is restored to the revised website version, and the inline split calculator is removed. The original payment demo's UI and business logic remain unchanged.

Local development: set DEMO_APP_URL=http://localhost:3001 in website/.env.local when the demo is running locally on that port. Do not commit credentials.
