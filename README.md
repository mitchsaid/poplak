# richardpoplak.com

Website for author, journalist and filmmaker Richard Poplak. A small static site built with [Eleventy](https://www.11ty.dev/).

## Run it locally

```bash
npm install
npm start        # dev server at http://localhost:8080
npm run build    # writes the site to _site/
```

## Updating content

Almost everything lives in plain data files under `src/_data/`. Edit them and the pages update.

| File | What it controls |
| --- | --- |
| `site.json` | Name, tagline, menu, contact details, links, Ballast details |
| `articles.json` | The Journalism list (newest first by `date`; leave `date` as `null` if unknown) |
| `works.json` | Books & Films. `featured: true` puts a title in "Latest projects" on the home page |
| `events.json` | Upcoming events: `{ "title", "venue", "city", "date": "2027-03-04", "url" }` |
| `ballast.js` | Pulls the three latest Ballast posts from the Substack feed at build time |

Images go in `src/assets/img/` (covers in `covers/`, portraits in `photos/`).

### Adding an article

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

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`, and once a day so the Ballast feed stays current. To switch it on, go to the repository's **Settings → Pages** and set **Source** to **GitHub Actions**. To use a custom domain, add it there and point the domain's DNS at GitHub Pages.

When the site is served from `https://<user>.github.io/<repo>/`, the workflow sets `PATH_PREFIX` so links and images resolve under that sub-path; on a custom domain it builds for the root. To test a sub-path build locally: `PATH_PREFIX=/poplak/ npm run build`.

The output in `_site/` is plain HTML, so it can also be hosted on Netlify, Cloudflare Pages or any static host.
