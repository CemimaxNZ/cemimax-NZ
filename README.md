# Cemimax New Zealand Website

A production-oriented Next.js website for Cemimax with the existing frontend preserved and a Sanity CMS layer added for non-technical content management.

## What changed

- The existing frontend layout, motion, responsiveness, and overall UX are preserved.
- The orange accent colour has been standardised to the official Cemimax brand colour `#E5007E`.
- The project is now structured for Sanity CMS as the editable content source.
- Sanity Studio is embedded in the project at `/studio`.
- A seed script is included to migrate the current hardcoded content into Sanity.
- A fallback content source is still included so the project can run before Sanity credentials are connected.

## Tech stack

- Next.js App Router
- React
- Tailwind CSS
- TypeScript
- Sanity CMS

## Routes

- `/`
- `/products`
- `/applications`
- `/projects`
- `/blog`
- `/blog/[slug]`
- `/downloads`
- `/contact`
- `/admin`
- `/studio`

## Main folders

```text
app/
  admin/
  applications/
  blog/
  contact/
  downloads/
  products/
  projects/
  studio/
  api/lead/
components/
content/
lib/
public/
sanity/
  schemaTypes/
scripts/
  seed-sanity.mjs
```

## Environment variables

Create a `.env.local` file using `.env.example`.

```bash
cp .env.example .env.local
```

Required values:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_API_VERSION`

Optional:

- `NEXT_PUBLIC_SANITY_STUDIO_TITLE`
- `SANITY_API_WRITE_TOKEN` for `npm run seed:sanity`

## How to create a Sanity account

1. Go to [sanity.io](https://www.sanity.io/).
2. Create an account.
3. Create a new Sanity project.
4. Choose or create a dataset, usually `production`.
5. Copy the project ID and dataset name into `.env.local`.

## How to connect this website to Sanity

1. Add your Sanity project values to `.env.local`.
2. Install dependencies:

```bash
npm install
```

3. Start the local app:

```bash
npm run dev
```

4. Open the admin handoff page:

[http://localhost:3000/admin](http://localhost:3000/admin)

5. Open the Studio directly:

[http://localhost:3000/studio](http://localhost:3000/studio)

## How to migrate the current content into Sanity

This project includes a seed script that migrates the current local content structure into Sanity.

Run:

```bash
npm run seed:sanity
```

What the seed script does:

- Creates singleton documents such as site settings and page settings
- Creates product categories
- Creates products
- Creates applications
- Creates projects
- Uploads the current built-in hero image and project before/after visuals where available
- Preserves the existing content structure as the initial Sanity content

Important:

- The seed script requires `SANITY_API_WRITE_TOKEN`.
- The write token must have permission to create and update documents and upload assets.

## How to run locally

```bash
npm install
npm run dev
```

Open:

- Website: [http://localhost:3000](http://localhost:3000)
- Admin handoff: [http://localhost:3000/admin](http://localhost:3000/admin)
- Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## How to build for production

```bash
npm run build
npm run start
```

## How to deploy to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Log in to Vercel and click `Add New...` -> `Project`.
3. Import this repository.
4. Vercel should detect `Next.js` automatically.
5. In the Vercel project settings, add the environment variables below.
6. Deploy.
7. After the first deploy, add the deployed Vercel domain to Sanity CORS origins so `/studio` can work on the live site.

Recommended environment variables in Vercel:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_API_VERSION`

Usually you do not need `SANITY_API_WRITE_TOKEN` in Vercel runtime unless you are running server-side write operations from the app.

Suggested Vercel values for this project:

- `NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app`
- `NEXT_PUBLIC_SANITY_PROJECT_ID=gbnlwmy0`
- `NEXT_PUBLIC_SANITY_DATASET=production`
- `NEXT_PUBLIC_SANITY_API_VERSION=2026-07-03`
- `NEXT_PUBLIC_SANITY_STUDIO_TITLE=Cemimax Content Studio`

When you connect the final custom domain later, update `NEXT_PUBLIC_SITE_URL` from the temporary Vercel domain to your final live domain, for example `https://cemimax.co.nz`.

## Sanity live domain checklist

If you want Sanity Studio to work on the deployed Vercel website:

1. Open your Sanity project management settings.
2. Add these origins in CORS settings:
   - `http://localhost:3000`
   - `https://your-project.vercel.app`
   - your final custom domain, if different
3. Redeploy in Vercel if you changed environment variables.

If `/studio` loads locally but not on the live site, missing Sanity CORS origins is the first thing to check.

## How to log into Sanity Studio

1. Open `/studio`.
2. Sign in with your Sanity account.
3. Sanity will show the content workspace configured for Cemimax.

## How the Studio is organised

The Studio is intentionally organised for office staff and non-technical users:

- `Site settings`
- `Homepage`
- `Products page`
- `Applications page`
- `Projects page`
- `Blog page`
- `Downloads page`
- `Contact page`
- `Product categories`
- `Products`
- `Applications`
- `Projects`
- `Blog posts`
- `Downloads`

This keeps static page settings separate from repeatable content collections.

## What editors can change in Sanity

### Homepage

- Hero title
- Hero subtitle
- Hero images
- CTA buttons
- Benefits
- Feature cards
- Homepage CTA banner
- Testimonials

### Products

- Product name
- Product description
- Product application use
- Product specifications
- Product images
- Product highlights
- Product categories
- Product PDF downloads

### Applications

- Application titles
- Application descriptions
- Icon choice
- Detail lists

### Projects

- Project title
- Project location
- Problem / solution / result content
- Before image
- After image

### Blog

- Blog page settings
- Blog posts
- Cover images
- Rich text article body
- Post SEO

### Downloads

- Download title
- Description
- Category
- PDF file
- Related product

### Contact information

- Company details
- Phone
- Email
- Address
- Social media links

### SEO

- Page title
- Meta description
- Open Graph image

## Rich text editing

Sanity rich text fields are configured to support:

- Headings
- Bold
- Italic
- Bullet lists
- Numbered lists
- Hyperlinks

## Media management

Editors can use the Sanity media fields to:

- Upload images
- Replace images
- Delete images
- Upload PDF files
- Replace PDF files

No code changes are required for those tasks.

## How editors publish content

1. Open `/studio`.
2. Edit the relevant content entry.
3. Upload or replace any required media.
4. Click `Publish`.
5. Refresh the website page if needed.

## How to add a new product

1. Open `/studio`.
2. Go to `Products`.
3. Click `Create new`.
4. Fill in:
   - Product name
   - Category
   - Image
   - Description
   - Application use
   - Specifications
   - Highlights
   - Downloadable PDF files
5. Publish the product.

The product will then appear on the frontend products page.

## How to invite editors and support multiple users

Sanity supports multiple users through its project membership system.

Typical workflow:

1. Open the Sanity project dashboard.
2. Go to project members or user management.
3. Invite staff by email.
4. Assign the appropriate access level.

This project is structured so administrators can invite editors later without needing to change the frontend code.

## Notes about fallback content

Before Sanity is connected, the website uses the local seed content in:

[content/site-content.json](/Users/huitian/Documents/Codex/2026-07-03/build-a-modern-responsive-seo-optimized-3/content/site-content.json)

Once Sanity is connected and populated, the website reads from Sanity instead.

## Important note for this workspace

This Codex environment currently cannot reach the npm registry, so the new Sanity packages could not be installed and runtime-tested here after the code changes.

What this means:

- The Sanity integration code and project structure have been added
- The existing site code has been refactored toward the Sanity data layer
- You still need to run `npm install` in a network-enabled environment to fetch the Sanity packages
- `package-lock.json` will also be refreshed at that point to include the new Sanity dependencies
- After that, run the seed script and verify Studio locally

If you see a stale type error mentioning the old deleted admin content route after restarting the app, clear the local Next build cache and run the app again:

```bash
rm -rf .next
npm run dev
```

## Recommended next steps

1. Run `npm install`
2. Add `.env.local`
3. Run `npm run seed:sanity`
4. Start the app with `npm run dev`
5. Open `/studio`
6. Publish or edit content
7. Deploy to Vercel
# cemimax-NZ
# cemimax-NZ
# cemimax-NZ
# cemimax-NZ
# cemimax-NZ
# cemimax-NZ
