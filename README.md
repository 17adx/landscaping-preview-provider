# Landscaping Preview Provider

A React application for presenting tailored landscaping website concepts. Visitors can explore a generic gallery or open a company-specific gallery and preview any of four independent design directions in an in-page overlay.

**Live gallery:** [preview.anassobhi.dev](https://preview.anassobhi.dev/)

**Source repository:** [17adx/landscaping-preview-provider](https://github.com/17adx/landscaping-preview-provider) (public)

The repository is publicly available for viewing and portfolio review.

No verified gallery screenshot is currently included in the repository.

## Overview

Landscaping Preview Provider is a design-concept gallery, not the official website of any listed landscaping company. It brings together company-specific preview content, a shared company registry, local illustrative imagery, and four separate React website templates. A company can be selected with the `companyId` query parameter; a design preview can be opened directly with `preview`.

## Features

- Company-specific galleries for five landscaping businesses.
- Four complete website concept previews, opened within the gallery overlay.
- Generic gallery and preview mode when no valid company is selected.
- URL-based company and design selection, including direct preview links.
- Responsive layouts for desktop, tablet, and mobile viewports.
- Invalid company and preview notifications, with graceful handling of missing information.
- Stock-image disclosures that distinguish illustrative images from verified company projects.
- Vercel Web Analytics and Speed Insights integrations.

## Companies

Company records are keyed by stable IDs in the company registry. The IDs are used with `?companyId=...`.

| Display name | ID |
| --- | --- |
| A Moment In Time Landscaping | `a-moment-in-time` |
| AJ's Landscape and Demolition LLC | `ajs-landscape-demolition` |
| Arizona Living Landscape & Design | `arizona-living-landscape-design` |
| Lundin & Ramos Landscaping | `lundin-ramos-landscaping` |
| Landscaping Unlimited AZ LLC | `landscaping-unlimited-az` |

For example, `https://preview.anassobhi.dev/?companyId=a-moment-in-time` opens that company's gallery. Add `&preview=modern-hardscape` to open a particular preview directly.

## Design directions

| Design | ID | Direction |
| --- | --- | --- |
| Modern Hardscape | `modern-hardscape` | Contemporary, geometric, clean, and structured. |
| Luxury Landscape | `luxury-landscape` | Refined, elegant, and editorial. |
| Warm Natural | `warm-natural` | Earthy, welcoming, and organic. |
| Midnight Forest | `midnight-forest` | Dark, atmospheric, and contemporary. |

Each direction has its own template and visual identity; selecting a company changes the data and image mapping without merging the templates into a single design.

## Technology

The project uses:

- React 19 and React DOM.
- Vite 8 with the React plugin and React Compiler Babel preset.
- Tailwind CSS 4 through `@tailwindcss/vite`.
- Framer Motion for preview transitions.
- Lucide React for interface icons.
- Vercel Web Analytics and Vercel Speed Insights.
- ESLint for linting.

Google Fonts used by the templates are loaded from `index.html`. The exact dependency declarations and scripts are in `package.json`.

## Repository structure

```text
public/
  favicon.svg, favicon-32x32.png, apple-touch-icon.png
  images/companies/{companyId}/
    hero/, services/, inspiration/, ASSETS.md
src/
  App.jsx                         Gallery, URL state, and preview overlay
  main.jsx                        React root and Vercel integrations
  components/
    previews/WebsitePreview.jsx   Selects the requested website template
    shared/                       Contact form and design-inspiration section
    templates/                    Four independent website concepts
  data/
    companies/                    Company-specific records
    companyRegistry.js            Registry and lookup by company ID
    companySchema.js              Company data normalization
    companyImages.js              Per-design image resolution
    genericPresentation.js        Generic gallery and preview data
  index.css                       Tailwind import, theme, and design tokens
index.html                        Document metadata, fonts, and icon references
vite.config.js                    Vite, React, Tailwind, and compiler configuration
package.json                      Dependencies and npm scripts
```

## Run locally

Requirements: Node.js and npm versions compatible with the installed Vite toolchain.

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal. To open a company-specific gallery locally, add a registered `companyId` query parameter, for example `?companyId=ajs-landscape-demolition`.

## Build and preview

The available project scripts are:

```sh
npm run build
npm run preview
npm run lint
```

`npm run build` creates the production bundle in `dist/`. Run `npm run preview` after building to serve that bundle locally. `npm run lint` runs ESLint.

## Vercel deployment

The production site is [preview.anassobhi.dev](https://preview.anassobhi.dev/), and `master` is the production branch. Vercel project settings control the Git integration, build configuration, and domain mapping; verify those settings in the Vercel dashboard when changing the deployment setup. Do not place deployment credentials or secrets in this repository.

## Image sourcing and disclosure

Images in company galleries and previews are locally stored stock/inspiration imagery used to demonstrate website design concepts. They are **not represented as photographs of completed projects by the corresponding company**. Actual company photos can be incorporated when a preview is customized into a final website.

Each company image collection has an `ASSETS.md` file documenting image IDs, local paths, source pages, photographer information where available, license details, alt text, intended usage, and stock status. Review the applicable asset record for source and license information. These records do not imply that the project author owns the stock photographs.

The Unsplash copyright license does not by itself establish permissions for depicted people, private property, trademarks, or other third-party material. No separate model, property, or trademark permissions are claimed here.

Nighttime imagery in the Midnight Forest direction is concept imagery. Its use does not establish that a company provides landscape-lighting services.

## Analytics

The React root in `src/main.jsx` mounts Vercel Web Analytics and Speed Insights. Production collection and reporting depend on the Vercel project configuration and deployment. Local development builds should not be treated as proof that production analytics data is being collected.

## Current limitations

- Contact forms are previews and are not connected to a message-receiving service; they are disabled and do not submit messages.
- Some company records intentionally omit uncertain contact or business information. Missing details should be confirmed before being added to customer-facing content.
- Stock imagery demonstrates a visual direction and should be replaced or supplemented with approved company photography when available.
- This repository does not include a backend, authentication system, or company-management dashboard.

## Acknowledgments and licensing

The interface is built with the libraries listed in `package.json`; refer to each library's own license for its terms. Stock image sources and recorded license information are listed in the company-specific `ASSETS.md` files. Google Fonts are loaded from Google Fonts as configured in `index.html`; consult the individual font family licenses for their terms.

**Project code notice:** Copyright (c) Anas Sobhi Salem. All rights reserved. This repository is publicly available for viewing and portfolio review. No license is granted to use, modify, or redistribute the project code. No MIT or Apache-2.0 project license is granted. Third-party dependencies, Google Fonts, and Unsplash images remain subject to their respective licenses and terms.
