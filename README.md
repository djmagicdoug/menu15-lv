# Menu15 Las Vegas

Menus, Nearby, Local Pros and Community in one app at lv.menu15.com, with Make Plans and a tip calculator. Plain HTML, CSS and JavaScript on Cloudflare, no build step.

- **Listings:** restaurants are in `data/menus.js`, shops and services in `data/places.js`, pros' cards in `data/pros.js`, stories and recipes in `data/community.js`, apartment complexes in `data/apartments.js`, the Gallery's photos in `data/gallery.js` (up to 5 for each business). The notes at the top of each file explain its parts.
- **Photos and logos:** `img/photos` and `img/logos` for restaurants, `img/nearby` for shops, `img/pros` for pros, `img/apartments` for apartment complexes, `img/gallery` for the Gallery (the sample photos are free ones from Unsplash).
- `app-data.js` joins the listings, `app.js` holds what the pages share (including the open listing), `list.js` runs both Menus and Nearby, `lp.js`, `cards.js` and `pros.css` run Local Pros.
- `daily.js` mixes the order of businesses once a day, at midnight Las Vegas time, on Menus, Nearby, Local Pros, Home Sweet Home, the Gallery and search. The order in the data files doesn't matter there. "Near me" sorts by distance and Specials by end date instead.
- `more.js` builds the More menu; its order is the list at the top of that file. `small-print.js` is the wording added to specials for new customers.
- `share.html` and `share.js` are the Community form. Each section's guidelines and questions are at the top of `share.js`; to pause a section, add it to `CLOSED` there. Submissions go to `server/community.js`, which saves them in the private R2 bucket `menu15-community` and emails them; the addresses are in `wrangler.jsonc`. Any that couldn't be emailed are listed under `not-emailed/` in the bucket. A new question also needs a line in `ANSWERS` there.
- `site.js` registers the offline copy and counts taps. After changing which files exist, update the list in `sw.js` and raise its version.
- `_redirects` sends the earlier site's addresses (`/r/<id>`, `/perks`, `/gallery/<id>`) to their new places.

The earlier restaurant-only site is commit `8525043`. To go back, revert the pull request that added this version.

At launch, remove the `noindex` line from each page and open up `robots.txt`.
