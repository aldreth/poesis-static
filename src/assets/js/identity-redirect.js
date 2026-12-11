// Invite and password-reset emails from Netlify Identity link to the home page
// with a token in the URL. The widget picks the token up and asks the editor to
// set a password; once they're logged in, send them on to the editor.
if (window.netlifyIdentity) {
  window.netlifyIdentity.on("init", (user) => {
    if (!user) {
      window.netlifyIdentity.on("login", () => {
        document.location.href = "/admin/";
      });
    }
  });
}
