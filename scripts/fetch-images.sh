#!/bin/sh
# Downloads the images (and the York song) still hosted on Squarespace into
# src/assets/. Run once from the project folder:  sh scripts/fetch-images.sh
# Images are requested at 1500px wide, which Squarespace resizes for us.
set -e
cd "$(dirname "$0")/.."

IMG="https://images.squarespace-cdn.com/content/v1/685a6f66d332405e9aa5dd0c"
OUT="src/assets/images"

get() {
  printf '%s ... ' "$2"
  curl -fsSL "$IMG/$1?format=1500w" -o "$OUT/$2" && echo ok || echo FAILED
}

get "e947352b-fe4b-44d8-9d42-d18ea0af1bdc/Landscape.jpg" landscape.jpg
get "75b13828-b931-4404-a901-b16a8ef22e75/Fay+24.jpg" fay.jpg
get "0b3df4e5-a782-4072-ac6c-aea75e10db4e/Jacobs+Well.jpg" jacobs-well.jpg
get "cae48ebd-13f2-4c12-8717-1cf2ea0b2952/wooden+bridge.jpg" wooden-bridge.jpg
get "1771941813229-RIEICTWF88OGMO3ADT0U/unsplash-image-6KkYYqTEDwQ.jpg" meditation.jpg
get "7270be76-f6c6-48f0-876b-a03600d0f9a3/Instragram+RH+photo.png" rob-hopkins.png
get "87e65348-faa0-4f48-9600-c16a83ff71b7/Image+for+Ioan+talk.png" ioan-fazey.png
get "5651fcf5-1d4c-4c73-b131-5d1bef568e16/rupert_read+photo+2.JPG" rupert-read.jpg
get "5b971f25-169a-4ab1-ad77-7c0d0ab939f4/Mountains+and+campfire.jpg" mountains-campfire.jpg
get "75aba604-0cb4-4827-9e37-83ad5f12c0bf/Lakes+trees.jpg" lakes-trees.jpg
get "536ce4b7-b764-40b6-831d-db23692dec23/pexels-windmills.jpg" windmills.jpg
get "209f677e-b575-45fa-803e-3816868eb141/Goliaths+curse.jpg" goliaths-curse.jpg
get "3d4c44e2-e8a2-45ef-9492-b703c3f68e27/Collage+1+-+War+and+Peace.jpg" collage-01.jpg
get "10957b94-7146-45e9-998c-dcb9bfdebaf1/Collage+2+-+Imaginign+a+better+world.jpg" collage-02.jpg
get "b107f0c2-e097-4a0e-a54a-838673ac798a/Collage+3+-+Ouse+is+a+breathing+heart.jpg" collage-03.jpg
get "9c7823e2-5d0d-4617-a11b-b5bb476fadea/Collage+4+-+Careless+streets.jpg" collage-04.jpg
get "200c1ac2-f2e8-45f0-a262-64ee2f9876b5/Collage+5+-+River+rerouted.jpg" collage-05.jpg
get "af6b873d-2586-4d1c-9d75-999e5de94b7f/Collage+6+-+Buzzzz.jpg" collage-06.jpg
get "389ad9f8-74f3-4555-b276-07e7915fa147/Collage+7+-+Belonging.jpg" collage-07.jpg
get "b41d316c-a8f8-466d-b891-6d5e34ee5bfb/Collage+8+-+The+art+of+conversation.jpg" collage-08.jpg
get "30debe27-cf67-4e1c-8bfa-347290d4e9e4/Collage+9+-+An+edible+garden.jpg" collage-09.jpg
get "9ba43a87-2bd7-46ce-9c59-243f31da67a1/Collage+10+-+The+year+in+big+dreams.jpg" collage-10.jpg
get "4c4a3bdd-665f-43c0-8893-7277c0abc2cb/Collage+11+-+To+the+future+of+Community+ownership.jpg" collage-11.jpg

mkdir -p src/assets/audio
printf 'york-song.mp3 ... '
curl -fsSL "https://static1.squarespace.com/static/685a6f66d332405e9aa5dd0c/t/6ae9b3a2bcb4bb2a26ce236b/1793700772705/York+Song+-+Rob+Hopkins+2026.mp3" \
  -o src/assets/audio/york-song.mp3 && echo ok || echo FAILED
