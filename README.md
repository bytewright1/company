# Bytewright Studio organization website

Responsive React and TypeScript website for an independent software development business. Business identity and contact details in `src/config/` are sample placeholders. Replace them with genuine, verified details before publishing.

## Requirements and setup

- Node.js 20 or later and npm.
- Install dependencies with `npm install`.
- Start the local site with `npm run dev`.
- Create a production bundle with `npm run build` and inspect it with `npm run preview`.

The project uses Vite, React, TypeScript, React Router, Tailwind CSS, Lucide icons, Framer Motion (available for future restrained transitions) and React Helmet Async. The current interface uses CSS transitions and does not require an animation runtime.

## Owner configuration

Owner-facing information is centralized in `src/config/`. Update these modules instead of editing page components:

| File | What it controls |
| --- | --- |
| `site.config.ts` | Canonical site URL, site name, description, locale, status and Search Console token |
| `company.config.ts` | Business and public brand names, tagline, description, mission, vision, logo, values, technologies and optional identifiers |
| `contact.config.ts` | Email addresses, phone, address, map, business hours and mailto recipient |
| `theme.config.ts` | Colors, font names, radii and content width; theme values become CSS variables at startup |
| `navigation.config.ts` | Navigation labels, paths and enabled flags |
| `services.config.ts` | Service content, icon key, features, order and active state |
| `projects.config.ts` | Confirmed project details, assets, technologies, categories, store/site links and display flag |
| `social.config.ts` | Social links (blank links are not rendered) |
| `seo.config.ts` | Default title, description, keywords, canonical domain and organization schema type |
| `legal.config.ts` | Effective dates, legal name, contact email and actual data-practice declarations |

### Brand and theme

The header, footer and browser favicon use `public/logo.png`, configured through `company.config.ts`. Replace it with the owner-approved brand asset and update the `logo` and `favicon` paths there if needed. Change colors and typography tokens in `theme.config.ts`; the app applies these as CSS custom properties. Update the title and domain in `site.config.ts` and `seo.config.ts` together.

### Contact and services

Replace the `example.com` email with an email address the business controls. The contact form validates all fields and opens a prefilled `mailto:` message; it does not submit to a server or store form data. Configure a real form provider/backend before changing the privacy wording. Add/remove services in `services.config.ts`; `active` controls display and `order` controls ordering.

### Projects and social accounts

`projects.config.ts` intentionally starts empty. Add only real projects whose descriptions and public links the owner has verified, then set `display: true`. Project images should be added to `public/` or `src/assets/` and referenced by their public path. Social links render only when a valid URL is configured in `social.config.ts`.

### SEO and legal pages

Each route supplies its own title, description and canonical URL via React Helmet Async. Set the production URL in `site.config.ts`; every production build generates `public/sitemap.xml` and `public/robots.txt` from that setting and the current route list in `scripts/generate-static.cjs`. Review the privacy and terms language against actual business practices and applicable law; update effective dates and declarations in `legal.config.ts`. This template is not legal advice.

## Google Search Console and Play Console

1. Deploy to the custom domain over HTTPS and confirm it loads without authentication.
2. Add the site as a **Domain property** in Google Search Console and publish the TXT record Google provides at the domain’s DNS host. DNS TXT verification is the preferred domain-wide option.
3. For URL-prefix verification by HTML meta tag, copy the token into `siteConfig.googleSiteVerification` in `src/config/site.config.ts`, rebuild and deploy. The meta tag is emitted only when the token is non-empty. Verify ownership in Search Console and submit `/sitemap.xml`.
4. Organization verification in Google Play Console is separate from proving website ownership in Search Console. A public website does not establish legal organization status and cannot guarantee Play Console approval.
5. Keep the genuine public business name and any address/contact details consistent with the organization’s official documents and Play Console profile. Supply actual registration documents, legal address, D-U-N-S information (if required), and authorized representative details directly through Google’s verification flow. Never use the sample data as evidence.

Structured data is generated as `Organization` JSON-LD from verified company and contact configuration, with optional address and configured social links only. Change the schema type only when it accurately describes the real organization. Do not publish registration or D-U-N-S identifiers unless the owner deliberately enables their public display.

## Custom domain and deployment

Build command: `npm run build`. Output directory: `dist`.

- **Cloudflare Pages:** connect the repository, set the build command/output above, then add the custom domain in Pages and publish the requested DNS records. `public/_redirects` provides the SPA fallback.
- **Vercel:** import the repository and use the Vite preset, `npm run build`, and `dist`. `vercel.json` routes app paths to the SPA entry point.
- **Netlify:** use `npm run build` and `dist`; `public/_redirects` handles deep links.

Enable HTTPS in the selected host’s domain settings and wait for the certificate before submitting the domain to Search Console or Play Console. No secret keys or server environment variables are used by this frontend. Do not place private credentials in `src/config/`.

## Publication checklist

- Replace the placeholder brand/legal names and description with genuine organization details.
- Replace sample email and add only contact/address details appropriate for public display.
- Replace the logo/favicon asset if needed and set canonical domain, sitemap and robots URLs.
- Confirm all navigation routes, service claims and legal copy.
- Add only verified projects, store links and social profiles.
- Review privacy/terms effective dates and data declarations against production integrations.
- Verify domain ownership in Search Console and handle Play Console organization verification separately using official documents.

There are no fabricated registrations, D-U-N-S numbers, customer claims, testimonials, certifications, team profiles or project listings in the initial configuration.
