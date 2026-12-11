# Poesis static site

A static archive of [poesis.org.uk](https://www.poesis.org.uk), built with
[Eleventy](https://www.11ty.dev/). It replaces the Squarespace site: there are
no future events, so the calendar is gone and everything that happened is on
the Past events and Singing circle pages.

## Running it

    npm install
    npm start        # site at http://localhost:8080, editor at /admin/
    npm run serve    # just the site, no editor
    npm run build    # writes _site/

## Editing content

The site uses [Decap CMS](https://decapcms.org). `npm start` runs Eleventy
and `decap-server` side by side; open <http://localhost:8080/admin/> and edit
pages, past events and site settings in a form. Saving writes straight to the
markdown and JSON files in `src/`, so review and commit the changes with git.
Uploaded images go into `src/assets/images/`.

### Editing on the live site

On the deployed site, <https://www.poesis.org.uk/admin/> uses the GitHub
backend: editors sign in with a GitHub account that has push access to
`aldreth/poesis-static`, and every save is a commit on `main` (which Netlify
then builds and deploys). One-off setup:

1. On GitHub, go to Settings → Developer settings → OAuth Apps → Register a
   new application. Set the **Authorization callback URL** to
   `https://api.netlify.com/auth/done`; the other fields can be anything
   (e.g. homepage `https://www.poesis.org.uk`). Copy the Client ID and
   generate a Client Secret.
2. On Netlify, open the site's Project configuration → Security → OAuth →
   Authentication Providers → Install Provider, choose GitHub and paste in
   the Client ID and Secret.
3. To let someone else edit, add them as a collaborator on the GitHub repo.

Sign-in only works on a domain attached to the Netlify site (the
`*.netlify.app` address or poesis.org.uk). On localhost the editor uses
`decap-server` instead, so no sign-in is needed.

The editor's fields are defined in `src/admin/config.yml`. Each page's content
lives in the front matter of its markdown file (`src/*.md`), and the matching
layout in `src/_layouts/` turns it into HTML.

## Images

Some images are still on Squarespace. Run this once to download them (it
replaces the placeholder files with the same names):

    npm run images

## Where things are

- `src/_data/site.json` – name, email, address, navigation
- `src/*.md` – one file per page, content in the front matter and body
- `src/events/*.md` – one file per past event (front matter + write-up)
- `src/admin/` – the Decap CMS editor and its config
- `src/assets/css/site.css` – all the styles
- `netlify.toml` – build settings and redirects from old Squarespace URLs
