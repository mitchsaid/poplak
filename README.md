# richardpoplak.org

Website for author, journalist and filmmaker Richard Poplak. A small static site built with [Eleventy](https://www.11ty.dev/).

## Run it locally

```bash
npm install
npm start        # dev server at http://localhost:8080
npm run build    # writes the site to _site/
```

## Updating content

Almost everything lives in plain data files under `src/_data/`. Edit them and the pages update.

### With Pages CMS

[Pages CMS](https://pagescms.org) gives these files an editing screen, so nobody needs to touch JSON. Its setup is in `.pages.yml`: the sidebar shows **Journalism**, **Events**, **Books & Films** and **Site settings**, and images upload to `src/assets/img/`. Every save is a commit to `main`, and Cloudflare rebuilds the site about a minute later.

To give someone access: sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub, open this repository, and invite them as a collaborator by email. They sign in with the address the invite went to and don't need a GitHub account.

### By hand

| File | What it controls |
| --- | --- |
| `site.json` | Name, tagline, menu, contact details, links, Ballast details |
| `articles.json` | The Journalism list (newest first by `date`; leave `date` as `null` if unknown) |
| `works.json` | Books & Films. `featured: true` puts a title in "Latest projects" on the home page |
| `events.json` | Events, which sort into Upcoming and Past by `date`: `{ "title", "venue", "city", "date": "2027-03-04", "url" }` |
| `ballast.js` | Pulls the three latest Ballast posts from the Substack feed at build time |

Images go in `src/assets/img/` (covers in `covers/`, portraits in `photos/`).

#### Adding an article

Add an entry to `src/_data/articles.json`:

```json
{
  "title": "Headline",
  "outlet": "The Globe and Mail",
  "outletShort": "Globe and Mail",
  "date": "2027-01-15",
  "url": "https://…",
  "dek": "Optional one-line summary shown on the Journalism page."
}
```

## Deploying

The site is hosted on Cloudflare Workers (`wrangler.jsonc`). Cloudflare Workers Builds is connected to this repository: every push to `main` runs `npm run build` and deploys `_site/` to richardpoplak.org. Cloudflare can also build preview versions of other branches (**Settings → Builds → Branch control**).

`.github/workflows/daily-rebuild.yml` asks Cloudflare for one extra build each morning, so the Ballast posts stay current and past events move to **Past events**. It needs a Cloudflare deploy hook:

1. In Cloudflare, open **Workers & Pages → richardpoplak → Settings → Builds → Deploy Hooks**, and create a hook for `main`.
2. In this repository on GitHub, add its URL as the secret `CLOUDFLARE_DEPLOY_HOOK` under **Settings → Secrets and variables → Actions**.
3. Run the workflow once from the **Actions** tab to check it.

The output in `_site/` is plain HTML, so it can be hosted anywhere static. `PATH_PREFIX` is still supported for serving from a sub-path, e.g. `PATH_PREFIX=/poplak/ npm run build`.
