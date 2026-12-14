import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  // Browsers and iOS also ask for these at the site root, unprompted
  eleventyConfig.addPassthroughCopy({
    "src/assets/favicon.ico": "favicon.ico",
    "src/assets/apple-touch-icon.png": "apple-touch-icon.png",
  });

  // Every <img> in the built pages is resized into WebP at a few widths with a
  // srcset, so phones don't download 1500px originals. Templates set `sizes`
  // (how wide the image is shown) and mark the main image of a page as eager.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    widths: [400, 800, 1200],
    urlPath: "/assets/img/",
    outputDir: "_site/assets/img/",
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "100vw" },
    },
  });

  // Decap CMS admin: copied as-is, never processed as templates
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.ignores.add("src/admin/**");

  // {{ "/assets/css/site.css" | hashed }} → /assets/build/site.1a2b3c4d.css
  // A copy named by a hash of its content, so browsers can cache it for a year
  // (see netlify.toml): an edit gives it a new name. The plain file is still
  // published for anything that links it directly, such as the CMS preview.
  const hashedFiles = new Map();
  eleventyConfig.addFilter("hashed", (url) => {
    const source = path.join("src", url);
    const hash = createHash("sha256")
      .update(readFileSync(source))
      .digest("hex")
      .slice(0, 10);
    const { name, ext } = path.parse(url);
    const hashedUrl = `/assets/build/${name}.${hash}${ext}`;
    hashedFiles.set(hashedUrl, source);
    return hashedUrl;
  });
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    for (const [hashedUrl, source] of hashedFiles) {
      const target = path.join(dir.output, hashedUrl);
      mkdirSync(path.dirname(target), { recursive: true });
      copyFileSync(source, target);
    }
  });

  // Markdown filters for text edited in the CMS and stored in front matter
  let markdown;
  eleventyConfig.amendLibrary("md", (lib) => {
    markdown = lib;
  });
  eleventyConfig.addFilter("md", (text) =>
    text ? markdown.render(String(text)) : "",
  );
  eleventyConfig.addFilter("mdInline", (text) =>
    text ? markdown.renderInline(String(text)) : "",
  );

  // Events are data for the past events page, not pages of their own
  eleventyConfig.addCollection("events", (api) =>
    api
      .getFilteredByGlob("src/events/*.md")
      .sort((a, b) => b.date - a.date),
  );

  // [{ year, items }] newest year first
  eleventyConfig.addFilter("groupByYear", (items) => {
    const groups = new Map();
    for (const item of items) {
      const year = item.date.getFullYear();
      if (!groups.has(year)) groups.set(year, []);
      groups.get(year).push(item);
    }
    return [...groups].map(([year, items]) => ({ year, items }));
  });

  eleventyConfig.addFilter("longDate", (date) =>
    new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/London",
    }).format(date),
  );

  // Video ID from any usual YouTube link (watch?v=, youtu.be/, /embed/, /shorts/)
  eleventyConfig.addFilter("youtubeId", (url) => {
    const match = String(url || "").match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
    );
    return match ? match[1] : "";
  });

  eleventyConfig.addFilter("isoDate", (date) =>
    date.toISOString().slice(0, 10),
  );

  eleventyConfig.addFilter("slug", (s) =>
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  );

  return {
    dir: { input: "src", includes: "_includes", layouts: "_layouts" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
