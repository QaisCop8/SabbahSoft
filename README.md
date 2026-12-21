# SabbahSoft website (sabbahsoft.com)

The company website plus an admin panel. Built with Next.js 15 and Postgres.

- Public site: Arabic at `/ar`, English at `/en` (`/` picks one from the browser language, or the visitor's last choice).
- Pages: home (hero, solutions, why us, latest news, demo request form), news list and articles, one page per solution.
- Admin panel: `/admin`
  - **Requests (الطلبات):** messages from the demo request form, with status new / contacted / closed and internal notes.
  - **Solutions (الأنظمة):** name, short and full description (Arabic and English), image, order, published or hidden.
  - **News (الأخبار):** title, tag, summary, body, image, date, draft or published.
  - **Site texts and settings:** hero texts, contact details, WhatsApp, social links, accent colour, logo.
  - **Account:** change password, add or deactivate admins.

Database tables are created automatically on first start. The eight solutions and the default texts are seeded once; after that everything is edited from the admin panel. Uploaded images are stored in Postgres, because Render's disk is wiped on every deploy.

## Run locally

1. Create a Postgres database, for example `sabbahsoft_dev`.
2. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
3. `npm install`, then `npm run dev`, and open http://localhost:3000.
4. Sign in at http://localhost:3000/admin with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

## Deploy on Render

1. Push this folder to a GitHub (or GitLab) repository.
2. In Render: **New → Blueprint**, pick the repository. `render.yaml` creates:
   - `sabbahsoft-db`: Render Postgres, linked to the web service through `DATABASE_URL`.
   - `sabbahsoft-web`: the Node web service (`npm ci && npm run build`, then `npm start`), health check `/api/health`.
3. Render asks for `ADMIN_EMAIL` and `ADMIN_PASSWORD`: the first admin account is created from them on the first start. Change the password from **Admin → الحساب والمديرون** after signing in.
4. Custom domain: in the web service, **Settings → Custom Domains**, add `sabbahsoft.com` and `www.sabbahsoft.com`, then add the DNS records Render shows at your domain registrar. Render issues the HTTPS certificate.

The plans and region in `render.yaml` (`starter` web service, `basic-256mb` database, Frankfurt) can be changed there before the first deploy, or later from the Render dashboard.

## Notes

- Admin sessions last 7 days. Five failed logins from one address lock it out for 15 minutes.
- The contact form has a hidden spam trap and a limit of 5 requests per 10 minutes per address.
- `/admin` and `/api` are excluded in `robots.txt`; `sitemap.xml` lists every published page in both languages.
