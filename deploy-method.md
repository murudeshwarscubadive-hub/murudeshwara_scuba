# Deployment Method (`deploy-method.md`)

**Repository:** `murudeshwara_scuba`  
**Remote (`origin`):** `https://github.com/murudeshwarscubadive-hub/murudeshwara_scuba.git`  
**Default Branch:** `main`  
**Hosting Provider:** **Vercel** (Project: `murudeshwar_scuba_dive`)  
**Deploy Trigger:** **Automatic Git integration on push to `main` (`vercel[bot]`)**

## Files & Configuration Checked

| Check | Result |
| :--- | :--- |
| `vercel.json` | Not present |
| `.vercel/` directory | Not present (listed in `.gitignore`) |
| `netlify.toml` | Not present |
| `.github/workflows/` | Not present (`.github` directory does not exist) |
| `Dockerfile` | Not present |
| `package.json` scripts | `dev`, `build`, `postbuild`, `start`, `lint` only (no `deploy` script; `@vercel/analytics` and `@vercel/speed-insights` are installed) |
| `git remote -v` | `origin https://github.com/murudeshwarscubadive-hub/murudeshwara_scuba.git` |

## Evidence Confirming Automatic Vercel Deployment

1. **Live HTTP headers (`https://www.murudeshwarscubadive.in/` and `https://murudeshwarscubadive.in/`):**
   - `Server: Vercel` (`X-Vercel-Id: bom1::...`).
   - Apex `https://murudeshwarscubadive.in/` responds with `301 Moved Permanently` redirecting to `https://www.murudeshwarscubadive.in/`.
2. **GitHub Commit Status API on previous `main` commit (`0aca822b14bb71dd72a7955afcab034b7d6e0dc9`):**
   - Status context: `Vercel` (`vercel[bot]`)
   - `"state": "pending"` -> `"Deployment has completed"` (`"state": "success"`)
   - Target URL: `https://vercel.com/murudeshwarscubadive-6317s-projects/murudeshwar_scuba_dive/CgiGjmc5R7ZyqfTvj1ZpxaVLBKP8`

## Action Taken

Because pushing to `origin/main` automatically triggers a Vercel production build and deployment:

```bash
git push origin main
git push origin pre-merge-backup
```
