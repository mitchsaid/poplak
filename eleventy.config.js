import { HtmlBasePlugin } from "@11ty/eleventy";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function (eleventyConfig) {
  // Rewrites root-relative links (/about/, /assets/…) when the site is served
  // from a sub-path such as https://mitchsaid.github.io/poplak/.
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  // "Oct 2026" style dates; accepts ISO strings or Date objects.
  eleventyConfig.addFilter("monthYear", (value) => {
    if (!value) return "";
    const d = new Date(value);
    return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });
  const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  eleventyConfig.addFilter("longDate", (value) => {
    const d = new Date(value);
    return `${d.getUTCDate()} ${LONG[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("day", (value) => new Date(value).getUTCDate());
  eleventyConfig.addFilter("monthShort", (value) => MONTHS[new Date(value).getUTCMonth()]);

  // Events split on the build date (the site rebuilds daily, so past events
  // move off "Upcoming" automatically).
  const today = () => new Date().toISOString().slice(0, 10);
  eleventyConfig.addFilter("upcoming", (arr) =>
    (arr || []).filter((e) => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date))
  );
  eleventyConfig.addFilter("past", (arr) =>
    (arr || []).filter((e) => e.date < today()).sort((a, b) => b.date.localeCompare(a.date))
  );
  eleventyConfig.addFilter("year", (value) => (value ? new Date(value).getUTCFullYear() : ""));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("where", (arr, key, val) => (arr || []).filter((x) => x[key] === val));

  // Newest first; undated items sink to the bottom.
  eleventyConfig.addFilter("byDateDesc", (arr) =>
    [...(arr || [])].sort((a, b) => (b.date ? Date.parse(b.date) : 0) - (a.date ? Date.parse(a.date) : 0))
  );

  // Group articles by year for the Journalism page.
  eleventyConfig.addFilter("groupByYear", (arr) => {
    const groups = [];
    for (const item of arr || []) {
      const label = item.date ? String(new Date(item.date).getUTCFullYear()) : "Earlier";
      let g = groups.find((x) => x.label === label);
      if (!g) groups.push((g = { label, items: [] }));
      g.items.push(item);
    }
    return groups;
  });

  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
