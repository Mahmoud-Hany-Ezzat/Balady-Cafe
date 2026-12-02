# Balady Cafe · قهوة بلدي

Website for **Balady Cafe**, an Egyptian *ahwa* (traditional coffeehouse) at Cleopatra Mall, Sharm El Sheikh.

**Live:** https://balady-cafe.vercel.app/

## About the design

The site is built to feel like a real Egyptian ahwa rather than a generic café template:

- **Bilingual, Arabic first.** Section headings are in Egyptian dialect (Aref Ruqaa, the sign-painter script), with English alongside. Arabic text is marked `lang="ar" dir="rtl"`.
- **Ahwa palette.** Green-painted walls, limewashed plaster, tea amber, brass and cement-tile red.
- **Local details.** Cement-tile dividers, a mashrabiya frame around the video, the address on a Cairo-style blue street sign, and the opening hours on a painted sign.
- **Order like a regular.** Pick a coffee sweetness (sada, ʿal-reeha, mazbout, ziyada) and the page shows what to say at the counter, with transliteration and meaning.
- **Shisha.** A section with a drawn shisha and the words you'll hear around one (hagar, mo'assel, tofahtein, ghayar el-fahm), with an 18+ notice.
- **Live open/closed status.** Uses Cairo time against the opening hours (daily, 9 AM – 4 AM).

## Stack

Plain HTML, CSS and JavaScript. No build step and no dependencies.

```
index.html          Page markup, meta tags and schema.org data
css/style.css       All styles, including responsive rules
js/main.js          Header, mobile menu, lazy videos, open status, order picker, map embed
js/animations.js    Scroll-reveal effects
assets/             Logo, images, self-hosted Latin fonts, compressed videos
robots.txt          Crawler rules
sitemap.xml         Sitemap for search engines
```

Latin fonts (Fraunces, Source Sans 3) are self-hosted. Arabic fonts (Aref Ruqaa, IBM Plex Sans Arabic) load from Google Fonts.

## Performance notes

- Hero and story videos load only when they scroll into view, and never under reduced motion or Data Saver.
- The Google Map loads only when the visitor clicks "Load the map".

## Running locally

Serve the folder with any static file server, for example:

```bash
npx serve .
```

Then open the address it prints.

## Deployment

Hosted on Vercel at https://balady-cafe.vercel.app/.

## Links

- Menu: https://balady-cafe.foodics.online/menu/-318382
- Instagram: https://www.instagram.com/balady.cafe
- Facebook: https://www.facebook.com/share/1BnWgUwWyb/
- Directions: https://maps.app.goo.gl/EaSBtoV6YePAR4ze6
