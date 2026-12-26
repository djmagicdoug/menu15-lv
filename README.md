# Menu15 Las Vegas

Real menus from the kitchens around you. Plain HTML site on Cloudflare Pages (no build step).

- `/` all menus and happy hour today (`index.html`)
- `/r/<id>` a restaurant's full menu page (`menu.html`, routed by `_redirects`)
- `/nearby` shops and services around partner restaurants
- `/plans` Make Plans
- `/perks` every Perks for locals offer on one page
- Data: `data/restaurants.js` and `data/nearby.js`. Each business needs a `logo` (shown in lists) and a hero photo (shown when its page opens)
- Look: `m15-look.css` (signs, awnings, lists) and `m15-street.js` (drawn storefronts, door sign, perks cart)
- Perks: everyday perks show their code; `"limited": true` asks for an email first. Saving emails is off until the privacy policy covers it, so the live site shows those codes without asking. See `SAVING` in `m15-perk.js` and the note in `wrangler.jsonc`
