# Polaris Global Education Center

Production website and installable PWA for [polarisoverseasedu.com](https://polarisoverseasedu.com).

## Stack

- Node.js 22+
- React 19 and TypeScript
- Vinext/Vite
- Cloudflare-compatible runtime used by ChatGPT Sites

## Open in VS Code

On Windows, use Git Bash or WSL in the VS Code terminal because the project build scripts use Bash.

```bash
git clone https://github.com/Umaircv/polaris-overseas-education.git
cd polaris-overseas-education
npm ci
npm run dev
```

Open the local URL shown in the terminal.

## Before pushing changes

```bash
npm run build
git status
```

## Recommended workflow

Keep `main` production-ready. Create a separate branch for each change:

```bash
git switch -c feature/short-change-name
git add .
git commit -m "Describe the change"
git push -u origin feature/short-change-name
```

Review the change in GitHub and merge it into `main` when ready.

## Publishing

The domain is registered and managed in Hostinger. The original copy of this site is hosted by ChatGPT Sites, where a GitHub push does not automatically update the live website — someone with access to that ChatGPT Sites project has to request deployment of the latest `main` version manually.

This fork can instead be deployed independently to your own Cloudflare account, with auto-deploy on every push to `main`. See "Deploying independently on Cloudflare" below.

### Deploying independently on Cloudflare

The app already runs on Cloudflare Workers + D1 under the hood (that's what ChatGPT Sites uses), so it can be deployed to any Cloudflare account directly, with no ChatGPT Sites access required.

**One-time setup:**

1. Create a free Cloudflare account at [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up).
2. Install Wrangler and log in: `npx wrangler login`.
3. Create the D1 database: `npx wrangler d1 create polaris-overseas-education`. Copy the `database_id` it prints.
4. Apply the schema to it: `npx wrangler d1 execute polaris-overseas-education --remote --file=./drizzle/0000_mysterious_the_initiative.sql`.
5. Create a Cloudflare API token (Account → API Tokens → "Edit Cloudflare Workers" template) and note your Account ID (Cloudflare dashboard, right sidebar).
6. In the GitHub repo settings → Secrets and variables → Actions, add:
   - `CF_D1_DATABASE_ID` — the database id from step 3
   - `CLOUDFLARE_API_TOKEN` — the token from step 5
   - `CLOUDFLARE_ACCOUNT_ID` — the account id from step 5
7. Push to `main`. `.github/workflows/deploy-cloudflare.yml` builds the site and runs `wrangler deploy` automatically. Check the Actions tab for the deployed `*.workers.dev` URL.
8. Once you're happy with it, point the domain's DNS (in Hostinger) at the new Cloudflare Worker (custom domain: Cloudflare dashboard → Workers & Pages → your worker → Settings → Domains & Routes).

**To deploy manually instead of via GitHub Actions**, run locally: `CF_D1_DATABASE_ID=<your-database-id> npm run deploy:cf` (after `npx wrangler login`).

New D1 schema migrations (`npm run db:generate` creates them under `drizzle/`) must be applied once to the remote database with `npx wrangler d1 execute polaris-overseas-education --remote --file=./drizzle/<new-migration>.sql` — the deploy workflow does not run them automatically.

## Main routes

- `/` — Home
- `/course-finder` — Five-country course finder
- `/italy-course-finder` — Italy programme portal
- `/scholarships` — Scholarship finder
- `/book-ielts-demo` — IELTS demo booking
- `/destinations` — Destinations
- `/blogs` — Blogs
- `/our-office` — Office and contact details

## Data notes

The Italy catalogue is stored as compressed JSON parts in `public/data/`. Scholarship and programme information should always be checked against the linked official sources before publishing deadline-sensitive updates.

Do not commit `.env` files, API keys, passwords, tokens, or private credentials.
