# Drew Morales — portfolio

Personal site for Drew Morales, a backend and cloud developer (.NET, Azure, and AI systems). The page is a Vite + React + TypeScript app. Content lives in one typed file so a wording or link change does not require a component edit.

## Stack

- [Vite](https://vite.dev/) builds the site and serves it in development.
- [React](https://react.dev/) renders the page from components.
- [TypeScript](https://www.typescriptlang.org/) checks props, the profile data, and the GitHub response.
- Plain CSS in `src/styles/global.css`. Colors and fonts are custom properties on `:root`.
- [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/) hosts the production build in `dist`.

Node.js 22 or newer. This repo includes `.nvmrc` with `22`.

## Project structure

```text
index.html                 HTML shell. Vite injects the script tag.
public/                    Copied into dist/ as-is.
  favicon.svg
  staticwebapp.config.json SPA fallback and redirects from the old .html URLs.
src/
  main.tsx                 Mounts <App> and loads fonts.
  App.tsx                  Composes the page sections.
  data/profile.ts          Name, contact links, experience, projects, skills.
  components/              One file per section, plus small shared pieces.
  hooks/useRecentCommits.ts  Loads TenantForge commits and tracks status.
  lib/githubCommits.ts     Builds the GitHub URL and parses the JSON.
  styles/global.css        Layout and the color palette.
.github/workflows/deploy.yml
```

Relative imports include the `.ts` or `.tsx` extension (`import { App } from './App.tsx'`). TypeScript is set up that way (`allowImportingTsExtensions`) so the path matches the file Vite bundles.

`src/data/profile.ts` is the file to edit when the words change. Components only read that object.

## Local development

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload. |
| `npm run typecheck` | `tsc --noEmit`. Reports type errors and writes no files. |
| `npm run lint` | Oxlint (React hooks rules). |
| `npm run build` | Typecheck, then write the production site to `dist/`. |
| `npm run preview` | Serve the `dist/` folder locally. Run `build` first. |

`npx tsc --noEmit` is the same check as `npm run typecheck`. The root `tsconfig.json` includes `src` and `vite.config.ts`, so that command typechecks the app.

## Edit the profile

Open `src/data/profile.ts`. The `Profile` type at the top of the file is the contract: if you omit a required field, `npm run typecheck` fails.

Strings that should stay hidden until you have a real URL are empty (`""`):

- `linkedInUrl` — example: `"https://www.linkedin.com/in/your-handle"`. The contact section and footer show LinkedIn only when this is set.
- `resumeUrl` — put the file in `public/` (for example `public/resume.pdf`) and set `resumeUrl` to `"/resume.pdf"`. Files in `public/` are served from the site root.
- A project's `href` — full URL for "View on GitHub" or "View project". `""` hides the link.
- A project's `repository` — `"owner/name"` to show recent public commits. `""` skips the list, and skips the GitHub API call. TenantForge uses `Elmosko-png/tenantforge`. Leave this empty for a private repo.
- A project's `details` — extra facts under the summary. `[]` hides the list.
- A project's `note` — short line under those facts. `""` hides it. The note is plain text, not a link.

To add another job, append an object to the `experience` array. To add a skill, append a string to the matching `skillGroups` list. The hero "Focus" list and the skills section both read `skillGroups`, so they stay in sync.

## Recent commits

`RecentCommits` calls `useRecentCommits('Elmosko-png/tenantforge')`. The hook requests the public GitHub API from the browser (no token) and stores one of four states:

- **loading** — skeleton and "Loading recent commits…"
- **ready** — up to five commits (first line of the message, short SHA, date)
- **empty** — GitHub returned an empty list ("No commits to show yet.")
- **error** — non-OK status or unreadable JSON, with **Try again**

Refresh sends the request again. Unauthenticated GitHub API calls are limited (60 per hour per IP). A 403 in the error line usually means that limit. Do not put a GitHub token in this frontend; anything shipped in `dist/` is public.

`src/lib/githubCommits.ts` checks the JSON at runtime. The hook treats the payload as `unknown` until `parseCommits` accepts it.

## Deploy to a new Azure Static Web App

The workflow at `.github/workflows/deploy.yml` is already set up for this app. You connect Azure by creating the resource and storing its deployment token. You do not need a second workflow file.

Production branch: `main`. The `stage` branch deploys to a named environment called `stage`. Pull requests into `main` or `stage` get a temporary preview URL, and closing the PR deletes that preview.

The Free plan includes production plus a few pre-production environments. Preview URLs are public.

### 1. Create the Static Web App

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Create a resource and search for **Static Web App**.
3. Choose the subscription and resource group, and name the app (for example `drew-morales-portfolio`).
4. Pick a region close to you and the **Free** plan unless you already want Standard.
5. For **Deployment source**, choose **Other**.

   Other keeps this repository's `deploy.yml` as the only workflow. If you choose GitHub here, Azure commits its own workflow and creates a secret with a generated name. You would then delete that generated workflow and point the secret at the name below.

6. Create the resource. On the overview page, copy the deployment token (**Manage deployment token**).

If you use the Azure CLI instead:

```bash
az group create --name rg-drew-portfolio --location eastus2
az staticwebapp create \
  --name drew-morales-portfolio \
  --resource-group rg-drew-portfolio \
  --location eastus2 \
  --sku Free
az staticwebapp secrets list \
  --name drew-morales-portfolio \
  --resource-group rg-drew-portfolio \
  --query "properties.apiKey" \
  --output tsv
```

The `secrets list` command prints the deployment token.

### 2. Store the token in GitHub

1. Open `https://github.com/Elmosko-png/portfolio/settings/secrets/actions`.
2. **New repository secret**.
3. Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
4. Value: the deployment token from Azure. Save.

The workflow reads that exact name. Until the secret exists, the deploy job skips the upload (`SKIP_DEPLOY_ON_MISSING_SECRETS`) and the **Typecheck and build** job is the check that should pass.

### 3. Build settings the workflow already uses

| Setting | Value | Why |
| --- | --- | --- |
| Build | `npm ci` then `npm run build` | The workflow produces `dist` on Node 22 before upload. |
| `app_location` | `dist` | This folder is the site. It includes `staticwebapp.config.json`. |
| `api_location` | empty | This site has no Azure Functions API. |
| `output_location` | empty | Required with `skip_app_build: true`. The action uploads `app_location` as-is. |
| `skip_app_build` | `true` | The workflow already built the site. Azure does not run a second build. |

The action is pinned to commit `4d27395796ac319302594769cfe812bd207490b1`, the current `v1` branch of `Azure/static-web-apps-deploy`. The `v1` tag points at a 2021 commit that ignores `deployment_environment`, so a push to `stage` would not reach the stage environment.

`public/staticwebapp.config.json` is copied into `dist/` by Vite. It does three things:

- Sends unknown paths (a refresh on a client route, later) to `index.html`.
- Leaves `/assets/*` and other real files alone, so JavaScript is not rewritten to HTML.
- Redirects the old `/about.html`, `/projects.html`, and `/contact.html` URLs to `/`.

### 4. Publish

Merge to `main`. The **Build and deploy** job installs dependencies, runs `npm run build`, and uploads `dist`. The production URL is on the Static Web App overview blade in Azure.

- A push to `stage` deploys the named `stage` environment (same token, `deployment_environment: stage`).
- A pull request into `main` or `stage` deploys a preview. The Azure action comments on the PR with the URL when `GITHUB_TOKEN` can write to pull requests.
- Closing that pull request runs the **Delete the PR preview** job (`action: close`).

### 5. Confirm the live site

Open the production URL and check:

- The hero reads Drew Morales, Backend & Cloud Developer (.NET, Azure, & AI Systems), US Citizen, Remote (UTC-4).
- TenantForge shows recent commits, or a clear error with **Try again** if GitHub is rate-limiting.
- Hard-refresh a path such as `/about.html` and confirm it lands on the home page.

Custom domains are optional: Static Web App → **Custom domains** → add the name Azure shows you, then create the DNS record at your registrar.
