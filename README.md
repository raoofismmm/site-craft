# Sitecraft — multi-store website builder

A responsive website-builder starter project. Customers can create an account, choose from 50 predesigned templates, customize page content and colours, upload images, add navigation links and optional contact/social details, then publish a store page.

## What's included

- 50 template starting points across 10 categories.
- Account registration and login through Supabase Auth.
- Store dashboard, editor, preview, save, publish/unpublish and delete.
- Store slugs are globally unique (enforced by a PostgreSQL `UNIQUE` constraint, not just a front-end check).
- Page editor for title, tagline, about text, content sections, CTA, colours, CSS gradients, background image, hero image, image gallery, navigation links, contact details and social links.
- Public store pages at `/site/store-name` for preview/testing.
- Wildcard-subdomain detection: once your wildcard domain is configured, `store-name.yourdomain.com` loads the matching published store.
- Local demo mode when Supabase environment variables are not configured. Demo accounts and stores are saved only in that browser and are not real secure accounts or shared websites.

## 1. Run it locally

Install Node.js 20 or later. In this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Connect Supabase (required for real accounts and shared websites)

1. Create a project at https://supabase.com.
2. Open **SQL Editor** in the Supabase dashboard.
3. Paste and run all of `supabase-schema.sql`.
4. Open **Project Settings → API** and copy the Project URL and anon/public key.
5. Copy `.env.example` to `.env` and fill in:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_ROOT_DOMAIN=yourdomain.com
```

6. In Supabase **Authentication → URL Configuration**, add your deployed website URL to Site URL / Redirect URLs. For local development add `http://localhost:5173/**` to allowed redirects.
7. If email confirmation is enabled, users must confirm their email before logging in.

Never put a Supabase `service_role` key in this frontend project. Only use the anon/public key; Row Level Security is enabled by the SQL schema.

## 3. Deploy from GitHub to Vercel

1. Create a GitHub repository and upload the contents of this ZIP (not the ZIP itself).
2. Import the repository at https://vercel.com/new.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add the three environment variables from `.env` in Vercel Project Settings → Environment Variables.
5. Redeploy after adding environment variables.

## 4. Set up customer subdomains

To use addresses such as `lazza.yourdomain.com`:

1. Buy/connect a domain you control, for example `yourdomain.com`, to your Vercel project.
2. In Vercel Project → Settings → Domains, add both `yourdomain.com` and the wildcard domain `*.yourdomain.com` to the same project. Vercel may ask you to configure DNS.
3. At your DNS provider, add the wildcard record Vercel instructs you to use (commonly a CNAME for `*` pointing to `cname.vercel-dns.com`; follow the exact values shown by Vercel for your domain).
4. Set `VITE_ROOT_DOMAIN=yourdomain.com` and redeploy.
5. The app reads the subdomain as the store slug and fetches that published store from Supabase.

The example `canva.vercel.app` is not a domain you can freely use for customer subdomains. Use a domain you own. Vercel's free `vercel.app` project subdomain does not give you control of arbitrary wildcard customer subdomains in the same way as a domain you own.

## Current MVP scope / important notes

- The editor is a guided visual settings editor with a live preview, not a full Canva-style free-position drag-and-drop canvas. Content sections can be added and edited; image placements are currently hero and gallery areas; custom links are placed in the site's navigation and main CTA.
- The template previews are generated from reusable original design systems (colours/layouts), not copied third-party website themes. If you later import external templates, verify each licence permits commercial use and redistribution inside a website-builder product.
- A store name is converted to a URL slug. Two stores cannot claim the same slug, even if the text differs only by spaces/capitalization.
- Add a custom domain you own before publishing subdomains. A wildcard DNS record and wildcard domain in Vercel are necessary for real customer subdomains.
- This is a starter/MVP. Before taking payments or handling large-scale customer data, add rate limiting, email verification policy, moderation/reporting, backup strategy, image cleanup, abuse prevention, and a production security review.

## Project structure

```text
src/
  App.jsx          Main app, dashboard, editor and public site
  lib.js           Supabase client, local demo storage, image upload
  templates.js     50 original template presets
  styles.css       Responsive UI and storefront styles
  main.jsx         React entry point
supabase-schema.sql
```
