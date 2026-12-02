# Wayne — Personal Brand Website

Public URL: https://waynehong0603.github.io/resume/

A mobile-first Vue 3 + TypeScript single-page portfolio for Wayne, Senior Manager · AI Application Engineering. Content is based on the supplied Version1 resume, with the original-color portrait extracted from that PDF.

## Preview and build

Requirements: Node.js 22.12+ (tested with 22.23.1) and npm.

```powershell
npm ci
npm run dev
```

Open the printed local URL, including `/resume/`.

```powershell
npm run typecheck
npm run build
npm run preview
```

The production build prerenders the full page to HTML and hydrates it with Vue. The generated `dist/` folder is the deployment artifact. Preview it over HTTP; do not open the build with `file://` because assets use the `/resume/` base path.

## Structure

- `src/data/content.ts`, `en.ts`, `zh-Hant.ts`: all page copy per language (English default, Traditional Chinese). Edit both language files together when changing text.
- `src/data/resume.ts`: language-neutral data (contact details, skill tags, project image and logo paths, stat icons).
- `src/composables/useLocale.ts`: language state; the choice is remembered in `localStorage` and restored after load so the prerendered English HTML hydrates unchanged.
- `src/App.vue`: the page narrative (about, stats, skills, career, patent applications, contact).
- `src/components/SiteHeader.vue`: language switch, section navigation, mobile menu and the centered name shown after the hero name scrolls away.
- `src/components/FeaturedWork.vue`: the four project stories.
- `src/components/ProjectShots.vue`: per-project screenshot carousel (2s autoplay, click for next, paused on hover, keyboard focus, touch and reduced motion).
- `src/components/SignalField.vue`: abstract ambient signal field behind the portrait.
- `src/components/Lines.vue`: renders a list of strings with line breaks.
- `src/composables/useReadingExperience.ts`: reading position, scroll progress (CSS variable), reveal observation and motion preference.
- `src/style.css`: mobile-first styles, technology-blue palette, sticky section labels and responsive layouts.
- `public/wayne.jpg`: original-color portrait, with no color filter or blend applied.
- `public/projects/`, `public/icons/`: supplied product screenshots, product logos and stat icons.
- `public/Wayne-Resume.pdf`: the supplied resume (kept in the build; no longer linked from the page).
- `scripts/prerender.mjs`: static HTML generation for first paint and SEO.
- `../../scripts/prepare-site.mjs`: combines the built application with the root homepage and historical assets.

## Design and interaction

The design alternates deep blue-black, cool white and light blue sections. Each numbered section label is the largest title in its section and stays pinned under the header until the next section takes over. Projects use one layout: logo and name, a one-line product description, a screenshot carousel and the challenge / role / outcome text.

Phones use a single reading column; wider screens place project text beside the carousel. Native scrolling is retained. No wheel or touch interception is used.

`prefers-reduced-motion` removes animation and smooth scrolling and stops carousel autoplay. Content is visible before JavaScript runs. An opt-in IntersectionObserver progressively reveals offscreen content. Main controls are at least 44px high where they are tap targets, navigation includes visible focus styling and a skip link, and the mobile menu closes with Escape.

## Publish to the existing URL

The editable source now lives in `apps/resume/` in the public
`WayneHong0603.github.io` repository. The former private `personal-resume`
repository was deleted after consolidation; it is not needed for builds or deployment.

Commit and push source changes to `main`. The GitHub Actions workflow installs
locked dependencies, runs the existing build (including type checking and
prerendering), assembles the site, and deploys it to GitHub Pages. Manual copying
between repositories is no longer required.

From the repository root, build the full website locally with:

```sh
npm --prefix apps/resume ci
npm --prefix apps/resume run build
node scripts/prepare-site.mjs
```

The root `dist/` contains the complete deployable website. `static/index.html`
remains the root homepage, and the resume build is placed in `dist/resume/`.
Historical files from `static/resume/assets/` remain available to cached pages.

GitHub Pages uses **GitHub Actions** as its publishing source. Keep the repository
name, `/resume/` path and Vite `base` unchanged to preserve
https://waynehong0603.github.io/resume/ . After publishing, verify that URL.
To roll back, revert the relevant source commit on `main` and let Actions deploy.

## Content rules and pending assets

All projects, dates, team size, ratings, degree and patent-application roles come from the supplied resume. The page does not claim granted patents or invent numerical impact. Patent application titles use the supplied Chinese translations on the Chinese page and the original English titles on the English page.

Product screenshots are the supplied real screenshots; review them for confidential content before publishing changes.

Not supplied and intentionally not represented by dead buttons: public project or case-study URLs and a preferred public LinkedIn or personal social-profile link.

When changing the title or contact details, update the metadata and JSON-LD in `index.html` as well as the content files.

Fonts are self-hosted Manrope, IBM Plex Mono and Space Grotesk via their npm packages (SIL Open Font License). No analytics, third-party widgets, remote font requests or tracking are included.
