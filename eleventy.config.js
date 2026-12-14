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
