# DongyPay website and demo

This repository contains two independent applications:

| App | Root directory | Framework |
| --- | --- | --- |
| Marketing website | website | Next.js |
| Full payment demo | demo | TanStack Start / Nitro |

Deploy both as separate Vercel projects from the main branch. For the demo, use the Vercel preset (automatically selected on Vercel; set NITRO_PRESET=vercel if necessary). Leave the output directory on its framework default. The original Node server preset remains available for Docker/local deployments.

## Connect the full demo

1. Deploy the demo folder and configure its Supabase environment variables using demo/.env.example. Use a dedicated demo database, apply the demo migrations, deploy the bill-actions Edge Function, and verify a simulated checkout. Do not use a production payment database.
2. Open the public demo URL and verify it works on mobile and desktop.
3. In the website Vercel project, set DEMO_APP_URL to that verified HTTPS URL in the desired environments. Do not commit credentials.
4. Redeploy the website. The Try Demo button and navigation link both open /demo, which redirects to the configured demo app. Without a valid URL, they open the existing interactive split calculator on the homepage instead.

For local development, the website can run on port 3000 and the demo on a separate port; set DEMO_APP_URL=http://localhost:3001 in website/.env.local if the demo is running there.

The copied demo is a simulated payment application, not a real payment processor. Verify database isolation and security before making it public.
