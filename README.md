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

On the deployed site, <https://www.poesis.org.uk/admin/> uses Netlify
Identity and Git Gateway. Editors log in with an email and password – they
don't need a GitHub account – and each save is committed to `main` on GitHub
by Git Gateway, which Netlify then builds and deploys. One-off setup, once
the Netlify site is deploying from the GitHub repo:

1. Netlify → the site → Project configuration → Identity → **Enable Identity**.
2. Under Identity → Registration, set **Invite only**, so nobody can sign
   themselves up.
3. Under Identity → Services → Git Gateway, select **Enable Git Gateway**
   (it connects to the GitHub repo the site deploys from).
4. Under the site's **Identity** tab, select **Invite users** and enter the
   editor's email. The invite links to the home page, where they set a
   password and are taken to the editor.

To remove an editor, delete them from the Identity tab.

Note: Netlify has deprecated Git Gateway (Identity itself is staying). It
still works, but if it is ever switched off the alternative is Decap's GitHub
backend, which needs each editor to have a GitHub account.

On localhost the editor uses `decap-server` instead, so no login is needed.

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
