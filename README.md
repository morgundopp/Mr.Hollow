# Mr. Hollow

A 3D house-escape game for 1 to 4 players, played in the browser on a phone or computer.
Play as Alexa, Luke, Kate or McKenna, in first or third person. AI teammates fill empty spots.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole game: house, characters, rules, screens |
| `net.js` | Online rooms, over Supabase Realtime |
| `three.min.js` | 3D library (three.js 0.160.0) |
| `supabase.js` | Supabase client library |
| `icon.svg` | Browser tab icon |

## Hosting

It is a static site with no build step. Publish the repo's top folder as it is.
In Netlify, leave the build command empty and set the publish directory to `/`.

The key in `net.js` is Supabase's public key, which is meant to be visible in the browser.
Never add the Supabase secret or service role key to this repo.
