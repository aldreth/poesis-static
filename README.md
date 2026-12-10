# Poesis static site

A static archive of [poesis.org.uk](https://www.poesis.org.uk), built with
[Eleventy](https://www.11ty.dev/). It replaces the Squarespace site: there are
no future events, so the calendar is gone and everything that happened is on
the Past events and Singing circle pages.

## Running it

    npm install
    npm start        # http://localhost:8080
    npm run build    # writes _site/

## Images

Some images are still on Squarespace. Run this once to download them (it
replaces the placeholder files with the same names):

    npm run images

## Where things are

- `src/_data/site.js` – name, email, address, navigation
- `src/events/*.md` – one file per past event (front matter + write-up)
- `src/_data/imagination.js` – the What Ifs and What Next lists
- `src/assets/css/site.css` – all the styles
- `netlify.toml` – build settings and redirects from old Squarespace URLs
