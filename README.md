# Wayne's website

This repository contains both the editable Vue source and deployment configuration
for [Wayne's resume](https://waynehong0603.github.io/resume/).

## Edit and preview

Requires Node.js 22.12+ and npm.

```sh
cd apps/resume
npm ci
npm run dev
```

Open the printed URL with `/resume/`. Edit both `src/data/en.ts` and
`src/data/zh-Hant.ts` when changing bilingual content. See
[the development guide](apps/resume/DEVELOPMENT.md) for the application structure.

## Publish

Push changes to `main`. GitHub Actions builds and prerenders the application,
assembles the website, and publishes it to GitHub Pages. Pages must use
**GitHub Actions** as its publishing source.

The repository name and Vite's `/resume/` base preserve the existing public URL.
The separate root homepage is kept in `static/index.html`.
Only the assembled `dist/` directory is published; application source is not
copied into the Pages artifact.

To build the complete website locally, from the repository root:

```sh
npm --prefix apps/resume ci
npm --prefix apps/resume run build
node scripts/prepare-site.mjs
```

`static/resume/assets/` preserves historical hashed assets for browsers that
cached older HTML. Current application files overwrite matching assets when
the website is assembled. Do not edit these historical build files.

## Migration and rollback

The application was imported unchanged from `WayneHong0603/personal-resume`
commit `d28358dfef4623e05f9a3cfc593f9d0620d46863`; its deployment instructions
were updated for this repository. The former source repository was deleted
after consolidation. All source changes and deployments now belong here.

To roll back a website change, revert the corresponding commit on `main`;
Actions rebuilds and republishes the reverted source. The previous branch-based
deployment is commit `b8f410fa0870974bfb2bf9bd5b5d7afc2d6d3fd0`.
