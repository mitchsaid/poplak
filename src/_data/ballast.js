// Latest Ballast posts, pulled from the Substack RSS feed at build time.
// If the feed can't be reached (offline build, Substack outage), the site
// falls back to the posts listed below so the build never fails.

const FEED = "https://ballastjournalism.substack.com/feed";

const FALLBACK = [
  { title: "The End of Ideology. Again.", url: "https://ballastjournalism.substack.com/p/the-end-of-ideology-again", date: "2026-11-17" },
  { title: "Pendulous Politics", url: "https://ballastjournalism.substack.com/p/pendulous-politics", date: "2026-11-06" },
  { title: "Elites Eliting: A Quick Catch-up", url: "https://ballastjournalism.substack.com/p/elites-eliting-a-quick-catch-up", date: "2026-10-27" },
];

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1].trim() : "";
};

export default async function () {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = xml.split("<item>").slice(1).map((chunk) => ({
      title: pick(chunk, "title"),
      url: pick(chunk, "link"),
      date: new Date(pick(chunk, "pubDate")).toISOString().slice(0, 10),
    }));
    const posts = items.filter((p) => p.title && p.url).slice(0, 3);
    return { posts: posts.length ? posts : FALLBACK, live: posts.length > 0 };
  } catch (err) {
    console.warn(`[ballast] Using fallback posts (${err.message})`);
    return { posts: FALLBACK, live: false };
  }
}
