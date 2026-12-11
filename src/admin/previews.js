// Editor previews, styled with the live site's CSS.
// `CMS`, `createClass` and `h` are globals provided by decap-cms.js.
CMS.registerPreviewStyle(
  "https://fonts.bunny.net/css?family=fraunces:400,500,600,400i|figtree:400,500,600&display=swap",
);
CMS.registerPreviewStyle("/assets/css/site.css");
CMS.registerPreviewStyle("/admin/preview.css");

const img = (props, src) => (src ? props.getAsset(src).toString() : null);

const EventPreview = createClass({
  render() {
    const { entry, widgetFor } = this.props;
    const data = (path) => entry.getIn(["data", ...path]);
    const src = img(this.props, data(["image", "src"]));
    const date = data(["date"]);
    const formatted = date
      ? new Date(date).toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "";
    return h(
      "main",
      {},
      h(
        "ol",
        { className: "events" },
        h(
          "li",
          { className: "event" },
          src &&
            h(
              "figure",
              {
                className:
                  "event__image" +
                  (data(["image", "fit"]) === "contain" ? " event__image--contain" : ""),
              },
              h("img", { src, alt: data(["image", "alt"]) || "" }),
            ),
          h(
            "div",
            { className: "event__body" },
            h("p", { className: "event__date" }, formatted),
            h("h3", { className: "event__title" }, data(["title"])),
            data(["speaker"]) && h("p", { className: "event__speaker" }, data(["speaker"])),
            h("div", { className: "event__text prose" }, widgetFor("body")),
          ),
        ),
      ),
    );
  },
});

// Pages: the intro (title, lede, image) and the main text.
// Structured parts such as lists of people are shown by the editor as fields.
const PagePreview = createClass({
  render() {
    const { entry, widgetFor } = this.props;
    const data = (path) => entry.getIn(["data", ...path]);
    const src = img(this.props, data(["image", "src"]));
    return h(
      "main",
      {},
      h(
        "article",
        { className: "page" },
        h(
          "header",
          { className: "page-intro" + (src ? " page-intro--with-image" : "") },
          h(
            "div",
            { className: "page-intro__text" },
            data(["eyebrow"]) && h("p", { className: "eyebrow" }, data(["eyebrow"])),
            h("h1", {}, data(["heading"]) || data(["title"])),
            data(["lede"]) && h("p", { className: "lede" }, data(["lede"])),
          ),
          src &&
            h(
              "figure",
              { className: "page-intro__image" },
              h("img", { src, alt: data(["image", "alt"]) || "" }),
            ),
        ),
        h("div", { className: "page-body prose" }, widgetFor("body")),
      ),
    );
  },
});

CMS.registerPreviewTemplate("events", EventPreview);
for (const name of [
  "home",
  "what",
  "how",
  "why",
  "about",
  "outreach",
  "singing-circle",
  "imagination-event",
  "past-events",
  "contact",
]) {
  CMS.registerPreviewTemplate(name, PagePreview);
}
