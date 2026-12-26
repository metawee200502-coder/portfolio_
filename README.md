# BLUE NOIR

Personal developer portfolio. Next.js (App Router), TypeScript and CSS Modules, exported as a static site.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run typecheck
npm run lint
npm run build      # writes the finished site to out/
npx serve out      # preview the finished site
```

`out/` can be hosted on Netlify, Vercel, Cloudflare Pages or any static host. Opening `out/index.html` by double-clicking will not work, because the pages need a web server.

## Before publishing

1. In `src/data/site.ts`, set `contact.email`. Add `links` or a `resume` file if you have them. Items left as `null` stay hidden, except email, which shows "Address to be added".
2. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the real address, for example `https://example.com`. Social previews, the sitemap and canonical links use it. Netlify and Vercel fill it in on their own.

## Where things live

| To change | Edit |
|---|---|
| Projects, roles, features, links, screenshots | `src/data/projects.ts` |
| Course records, GPAX, credits | `src/data/coursework.ts` |
| Skills and where they were used | `src/data/skills.ts` |
| Development notes | `src/data/archive.ts` |
| Midnight Radio tracks | `src/data/radio.ts` |
| Colours, type and spacing | `src/app/globals.css` |

### Screenshots

Phone screens go in `public/images/phone/` as `name.webp`, 560px wide. Wide screens go in `public/images/wide/` as `name.webp` (1440px) with a second copy named `name-720.webp` (720px). Then list them in the project's `gallery`.

Hotel & Activity Booking and Healthcare Clinic use an illustration as their cover until real screens are added. To replace one, set its `cover` and remove `illustration: true`. If the new cover is a phone screen, also set `thumbnail` to a wide image for the Works archive list.

### Adding a project

Add its ID to `ProjectId` and an entry to `projects`. The Works page, detail page, archive and sitemap update on their own. The hero has seven lit windows, so an eighth project also needs a window in `design/hotel-scene.mjs` and `src/components/home/HotelScene.tsx`.

### Artwork and music

The hotel scene is drawn by `design/hotel-scene.mjs`, and the radio loop is synthesised by `design/make-radio-loop.py`. Both are original to this site. Only add music you own or have a licence for.
