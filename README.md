# Metawee Maithong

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

## GitHub Pages

The live site is https://metawee200502-coder.github.io/portfolio_/. It is served from the `gh-pages` branch, which holds only the finished build. Pushing to `main` does not update it by itself. To build for that address:

```
NEXT_PUBLIC_BASE_PATH=/portfolio_ NEXT_PUBLIC_SITE_URL=https://metawee200502-coder.github.io/portfolio_ npm run build
```

Then replace the contents of the `gh-pages` branch with `out/`, keeping the empty `.nojekyll` file.

## Before publishing

1. `src/data/site.ts` holds the name and `contact.email`. Add `links` or a `resume` file if you have them. Items left as `null` stay hidden.
2. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the real address, for example `https://example.com`. Social previews, the sitemap and canonical links use it. Netlify and Vercel fill it in on their own.

## Where things live

| To change | Edit |
|---|---|
| Projects, roles, features, links, screenshots | `src/data/projects.ts` |
| Course records, GPAX, credits | `src/data/coursework.ts` |
| Skills and where they were used | `src/data/skills.ts` |
| Development notes | `src/data/archive.ts` |
| Thai text | `src/data/th.ts` |
| Midnight Radio tracks | `src/data/radio.ts` |
| Colours, type and spacing | `src/app/globals.css` |

### Thai and the colour themes

The header button switches between English and Thai, and the theme button (a dot in the wide header, a row in the phone menu) switches between blue and wine red. Both choices are kept in the visitor's browser. English and wine red are the defaults.

Write text in English inside `<T>` or `<Title>` and add its Thai to `src/data/th.ts`. The build stops if a sentence has no Thai. Client components use `<Both en="" th="" />`. Image descriptions and page titles stay in English.

Thai is set in Angsana New when the visitor's computer has it. It belongs to Microsoft and is not in this repository, so phones and other computers show Kinnari, a free typeface that looks close (`src/fonts/`, with its licence).

The red palette is in `src/app/globals.css` under `html[data-theme="red"]`. Artwork shown with `<ThemedImage>` needs a `name-red.webp` next to `name.webp`.

### Screenshots

Phone screens go in `public/images/phone/` as `name.webp`, 560px wide. Wide screens go in `public/images/wide/` as `name.webp` (1440px) with a second copy named `name-720.webp` (720px). Then list them in the project's `gallery`.

A project's `cover` is one of these images. If it is a phone screen, also set `thumbnail` to a wide image for the Works archive list.

### Adding a project

Add its ID to `ProjectId` and an entry to `projects`. The Works page, detail page, archive and sitemap update on their own. The hero has seven lit windows, so an eighth project also needs a window in `design/hotel-scene.mjs` and `src/components/home/HotelScene.tsx`.

### Motion

Effects that run across the site (lobby doors, page curtain, lamp light, card tilt) are in `src/components/motion/`. Night sky and flip board are in `src/components/home/`, skill lights in `src/components/skills/SkillLights.tsx` and the room key in `src/components/projects/RoomKey.tsx`. Their numbers and roles come from `src/data/`, so they follow your edits.

Use `<Title>` for a heading that rises into place. For an image that unveils, give the image `className="veil"` and a parent `data-reveal`. The doors open once per browser session; to see them again, open a new tab. All of it stays off for visitors whose device asks for reduced motion.

### Artwork and music

The hotel scene is drawn by `design/hotel-scene.mjs` (blue) and `design/hotel-scene-red.mjs` (wine red), and the radio loop is synthesised by `design/make-radio-loop.py`. Both are original to this site. Only add music you own or have a licence for.
