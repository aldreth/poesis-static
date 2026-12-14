// Invite and password-reset emails from Netlify Identity link to the home page
// with a token in the URL hash (#invite_token=…, #recovery_token=…). Only then
// load the Identity widget, which picks the token up and asks the editor to set
// a password; once they're logged in, send them on to the editor. Everyone else
// is spared the 240 KB widget.
if (/(^|&)[a-z_]*token=|(^|&)error=/.test(location.hash.slice(1))) {
  const script = document.createElement("script");
  script.src = "https://identity.netlify.com/v1/netlify-identity-widget.js";
  script.onload = () => {
    const identity = window.netlifyIdentity;
    // Loaded after the page has parsed, the widget runs init() as soon as it
    // loads, so check for a user here rather than waiting for "init".
    if (identity && !identity.currentUser()) {
      identity.on("login", () => {
        document.location.href = "/admin/";
      });
    }
  };
  document.head.append(script);
}
